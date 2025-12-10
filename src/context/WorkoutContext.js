import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { workouts as staticWorkouts } from '../data/workouts';

const WorkoutContext = createContext();

export const WorkoutProvider = ({ children }) => {
    const [stats, setStats] = useState({
        completedWorkouts: 0,
        totalMinutes: 0,
    });

    const [history, setHistory] = useState([]);
    const [customWorkouts, setCustomWorkouts] = useState([]);

    useEffect(() => {
        loadProgress();
    }, []);

    const loadProgress = async () => {
        try {
            const storedStats = await AsyncStorage.getItem('@user_stats');
            const storedHistory = await AsyncStorage.getItem('@user_history');
            const storedWorkouts = await AsyncStorage.getItem('@user_workouts');

            if (storedStats) setStats(JSON.parse(storedStats));
            if (storedHistory) setHistory(JSON.parse(storedHistory));
            if (storedWorkouts) setCustomWorkouts(JSON.parse(storedWorkouts));
        } catch (e) {
            console.error('Failed to load progress', e);
        }
    };

    const completeWorkout = async (workoutDurationMinutes, workoutName) => {
        const newStats = {
            completedWorkouts: stats.completedWorkouts + 1,
            totalMinutes: stats.totalMinutes + workoutDurationMinutes
        };

        const newHistoryItem = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            name: workoutName,
            duration: workoutDurationMinutes
        };

        const newHistory = [newHistoryItem, ...history];

        setStats(newStats);
        setHistory(newHistory);

        try {
            await AsyncStorage.setItem('@user_stats', JSON.stringify(newStats));
            await AsyncStorage.setItem('@user_history', JSON.stringify(newHistory));
        } catch (e) {
            console.error('Failed to save progress', e);
        }
    };

    const addCustomWorkout = async (workout) => {
        const newWorkouts = [...customWorkouts, { ...workout, isCustom: true }];
        setCustomWorkouts(newWorkouts);
        try {
            await AsyncStorage.setItem('@user_workouts', JSON.stringify(newWorkouts));
        } catch (e) {
            console.error('Failed to save custom workouts', e);
        }
    };

    const allWorkouts = [...staticWorkouts, ...customWorkouts];

    return (
        <WorkoutContext.Provider value={{ stats, history, workouts: allWorkouts, completeWorkout, addCustomWorkout }}>
            {children}
        </WorkoutContext.Provider>
    );
};

export const useWorkout = () => useContext(WorkoutContext);
