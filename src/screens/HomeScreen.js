import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useWorkout } from '../context/WorkoutContext';
import { useTheme } from '../context/ThemeContext';
import Card from '../components/Card';
import Button from '../components/Button';
import { spacing, typography } from '../utils/theme';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreen({ navigation }) {
    const { user } = useAuth();
    const { stats } = useWorkout();
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = getStyles(colors);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>{getGreeting()}</Text>
                        <Text style={styles.username}>{user?.name || 'Guest'}</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                        <View style={styles.profileIconPlaceholder}>
                            <Icon name="person" size={24} color={colors.white} />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Today's Workout Suggestion (Mock) */}
                <Text style={styles.sectionTitle}>Today's Workout</Text>
                <Card style={styles.workoutCard}>
                    <View style={styles.workoutInfo}>
                        <Text style={styles.workoutTitle}>Full Body Crush</Text>
                        <Text style={styles.workoutMeta}>45 min • 12 Exercises</Text>
                    </View>
                    <Button
                        title="Start"
                        onPress={() => {
                            navigation.navigate('WorkoutList');
                        }}
                        style={styles.startButton}
                        textStyle={{ color: colors.secondary }} // Button text dark/colored
                    />
                </Card>

                {/* Stats Grid */}
                <Text style={styles.sectionTitle}>Your Progress</Text>
                <View style={styles.statsRow}>
                    <Card style={styles.statCard}>
                        <Text style={styles.statValue}>{stats.completedWorkouts}</Text>
                        <Text style={styles.statLabel}>Workouts</Text>
                    </Card>
                    <Card style={styles.statCard}>
                        <Text style={styles.statValue}>{Math.floor(stats.totalMinutes / 60)}h {stats.totalMinutes % 60}m</Text>
                        <Text style={styles.statLabel}>Active Time</Text>
                    </Card>
                </View>

                {/* Quick Actions */}
                <Text style={styles.sectionTitle}>Menu</Text>
                <View style={styles.menuGrid}>
                    <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('WorkoutList')}>
                        <Icon name="fitness-center" size={32} color={colors.primary} />
                        <Text style={styles.menuText}>Workouts</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Progress')}>
                        <Icon name="show-chart" size={32} color={colors.secondary} />
                        <Text style={styles.menuText}>Progress</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        padding: spacing.l,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.l,
    },
    greeting: {
        ...typography.body,
        color: colors.textSecondary,
    },
    username: {
        ...typography.header,
        color: colors.text,
    },
    profileIconPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sectionTitle: {
        ...typography.subheader,
        color: colors.text,
        marginTop: spacing.m,
        marginBottom: spacing.s,
    },
    workoutCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.secondary, // Different visual weight
    },
    workoutInfo: {
        flex: 1,
    },
    workoutTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.white,
    },
    workoutMeta: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
    },
    startButton: {
        backgroundColor: colors.white,
        paddingVertical: spacing.s,
        paddingHorizontal: spacing.m,
        minWidth: 80,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statCard: {
        flex: 0.48,
        alignItems: 'center',
        paddingVertical: spacing.l,
        backgroundColor: colors.card,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: spacing.xs,
    },
    statLabel: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    menuGrid: {
        flexDirection: 'row',
        gap: spacing.m,
        marginTop: spacing.s,
    },
    menuItem: {
        flex: 1,
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: spacing.l,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuText: {
        marginTop: spacing.s,
        fontWeight: '600',
        color: colors.text,
    }
});
