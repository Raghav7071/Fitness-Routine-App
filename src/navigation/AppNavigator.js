import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { colors as defaultColors } from '../utils/theme';

import AuthScreen from '../screens/AuthScreen';
import HomeScreen from '../screens/HomeScreen';
import WorkoutListScreen from '../screens/WorkoutListScreen';
import ExerciseDetailScreen from '../screens/ExerciseDetailScreen';
import WorkoutPlayerScreen from '../screens/WorkoutPlayerScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AddWorkoutScreen from '../screens/AddWorkoutScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const { user, isLoading } = useAuth();
    const { isDarkMode, theme } = useTheme();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={defaultColors.primary} />
            </View>
        );
    }

    // Map our custom theme to Navigation Theme
    const navigationTheme = {
        ...isDarkMode ? DarkTheme : DefaultTheme,
        colors: {
            ...isDarkMode ? DarkTheme.colors : DefaultTheme.colors,
            primary: theme.colors.primary,
            background: theme.colors.background,
            card: theme.colors.card,
            text: theme.colors.text,
            border: theme.colors.border,
        }
    };

    return (
        <NavigationContainer theme={navigationTheme}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {user ? (
                    <>
                        <Stack.Screen name="Home" component={HomeScreen} />
                        <Stack.Screen name="WorkoutList" component={WorkoutListScreen} />
                        <Stack.Screen name="ExerciseDetails" component={ExerciseDetailScreen} />
                        <Stack.Screen name="WorkoutPlayer" component={WorkoutPlayerScreen} />
                        <Stack.Screen name="Progress" component={ProgressScreen} />
                        <Stack.Screen name="Profile" component={ProfileScreen} />
                        <Stack.Screen name="AddWorkout" component={AddWorkoutScreen} options={{ presentation: 'modal' }} />
                    </>
                ) : (
                    <Stack.Screen name="Auth" component={AuthScreen} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
