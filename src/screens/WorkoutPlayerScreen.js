import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWorkout } from '../context/WorkoutContext';
import { useTheme } from '../context/ThemeContext';
import Button from '../components/Button';
import { spacing, typography } from '../utils/theme';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function WorkoutPlayerScreen({ route, navigation }) {
    const { workout } = route.params;
    const { completeWorkout } = useWorkout();
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = getStyles(colors);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [timer, setTimer] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);

    // Determine current exercise
    const currentExercise = workout.exercises[currentIndex];
    const isTimed = currentExercise.type === 'timed';
    const totalExercises = workout.exercises.length;

    const timerRef = useRef(null);

    // Initialize timer for timed exercises
    useEffect(() => {
        if (isTimed) {
            setTimer(currentExercise.duration);
            setIsTimerRunning(false);
        } else {
            setTimer(0);
            setIsTimerRunning(false);
        }
        return () => clearInterval(timerRef.current);
    }, [currentIndex]);

    useEffect(() => {
        if (isTimerRunning && timer > 0) {
            timerRef.current = setInterval(() => {
                setTimer((prev) => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current);
                        setIsTimerRunning(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [isTimerRunning, timer]);

    const toggleTimer = () => {
        setIsTimerRunning(!isTimerRunning);
    };

    const handleNext = () => {
        if (currentIndex < totalExercises - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            finishWorkout();
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const finishWorkout = () => {
        Alert.alert(
            "Workout Complete!",
            "Great job crushing this workout.",
            [
                {
                    text: "Finish",
                    onPress: async () => {
                        await completeWorkout(workout.duration, workout.title);
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Home' }],
                        });
                    }
                }
            ]
        );
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const progressPercent = ((currentIndex + 1) / totalExercises) * 100;

    return (
        <SafeAreaView style={styles.container}>
            {/* Header with Progress Bar */}
            <View style={styles.header}>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
                </View>
                <Text style={styles.progressText}>Exercise {currentIndex + 1} of {totalExercises}</Text>
            </View>

            {/* Main Content */}
            <View style={styles.content}>
                <Text style={styles.exerciseTitle}>{currentExercise.name}</Text>

                {/* Placeholder for Image/GIF */}
                <View style={styles.mediaPlaceholder}>
                    <Icon name="fitness-center" size={64} color={colors.textSecondary} />
                    <Text style={styles.placeholderText}>Demonstration</Text>
                </View>

                {/* Instructions / Timer / Reps */}
                <View style={styles.controls}>
                    {isTimed ? (
                        <View style={styles.timerContainer}>
                            <Text style={styles.timerText}>{formatTime(timer)}</Text>
                            <TouchableOpacity onPress={toggleTimer} style={styles.timerButton}>
                                <Icon name={isTimerRunning ? "pause" : "play-arrow"} size={40} color={colors.primary} />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.repsContainer}>
                            <Text style={styles.repsValue}>{currentExercise.reps}</Text>
                            <Text style={styles.repsLabel}>Reps</Text>
                        </View>
                    )}

                    {currentExercise.sets && (
                        <Text style={styles.setsText}>{currentExercise.sets} Sets</Text>
                    )}

                    <Text style={styles.instructions}>
                        {currentExercise.instructions || "Perform the exercise with good form."}
                    </Text>
                </View>
            </View>

            {/* Footer Navigation */}
            <View style={styles.footer}>
                <TouchableOpacity onPress={handlePrevious} disabled={currentIndex === 0} style={[styles.navButton, currentIndex === 0 && styles.disabledButton]}>
                    <Icon name="chevron-left" size={32} color={currentIndex === 0 ? colors.border : colors.text} />
                    <Text style={[styles.navText, currentIndex === 0 && { color: colors.border }]}>Prev</Text>
                </TouchableOpacity>

                {currentIndex === totalExercises - 1 ? (
                    <Button title="Finish" onPress={handleNext} style={styles.mainButton} />
                ) : (
                    <Button title="Next Exercise" onPress={handleNext} style={styles.mainButton} />
                )}
            </View>
        </SafeAreaView>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        padding: spacing.m,
    },
    progressBarBg: {
        height: 8,
        backgroundColor: colors.card,
        borderRadius: 4,
        marginBottom: spacing.s,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: colors.primary,
    },
    progressText: {
        textAlign: 'center',
        color: colors.textSecondary,
        fontSize: 12,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        padding: spacing.l,
        justifyContent: 'center',
    },
    exerciseTitle: {
        ...typography.header,
        textAlign: 'center',
        marginBottom: spacing.l,
        color: colors.text,
    },
    mediaPlaceholder: {
        width: '100%',
        height: 200,
        backgroundColor: colors.card,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    placeholderText: {
        color: colors.textSecondary,
        marginTop: spacing.s,
    },
    controls: {
        alignItems: 'center',
        width: '100%',
    },
    timerContainer: {
        alignItems: 'center',
        marginBottom: spacing.m,
    },
    timerText: {
        fontSize: 64,
        fontWeight: 'bold',
        color: colors.text,
        fontVariant: ['tabular-nums'],
    },
    timerButton: {
        marginTop: spacing.s,
        padding: spacing.s,
        backgroundColor: colors.card,
        borderRadius: 50,
    },
    repsContainer: {
        alignItems: 'center',
        marginBottom: spacing.m,
    },
    repsValue: {
        fontSize: 64,
        fontWeight: 'bold',
        color: colors.primary,
    },
    repsLabel: {
        fontSize: 20,
        color: colors.textSecondary,
    },
    setsText: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: spacing.m,
        color: colors.text,
    },
    instructions: {
        textAlign: 'center',
        color: colors.textSecondary,
        fontSize: 14,
        paddingHorizontal: spacing.m,
    },
    footer: {
        padding: spacing.l,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    navButton: {
        alignItems: 'center',
        padding: spacing.s,
    },
    disabledButton: {
        opacity: 0.5,
    },
    navText: {
        fontSize: 12,
        color: colors.text,
    },
    mainButton: {
        flex: 1,
        marginLeft: spacing.m,
    },
});
