import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useWorkout } from '../context/WorkoutContext';
import { useTheme } from '../context/ThemeContext';
import { spacing, typography } from '../utils/theme';
import Card from '../components/Card';

export default function ProgressScreen() {
    const { history, stats } = useWorkout();
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = getStyles(colors);

    const renderHistoryItem = ({ item }) => (
        <Card style={styles.historyCard}>
            <View>
                <Text style={styles.workoutName}>{item.name}</Text>
                <Text style={styles.workoutDate}>{new Date(item.date).toLocaleDateString()}</Text>
            </View>
            <Text style={styles.workoutDuration}>{item.duration} min</Text>
        </Card>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Your Progress</Text>

            <View style={styles.statsContainer}>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>{stats.completedWorkouts}</Text>
                    <Text style={styles.statLabel}>Total Workouts</Text>
                </View>
                <View style={styles.separator} />
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>{stats.totalMinutes}</Text>
                    <Text style={styles.statLabel}>Total Minutes</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>History</Text>
            {history.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>No workouts completed yet.</Text>
                    <Text style={styles.emptySubText}>Start a workout to see your progress here!</Text>
                </View>
            ) : (
                <FlatList
                    data={history}
                    renderItem={renderHistoryItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.l,
        paddingTop: spacing.xl + 20,
    },
    headerTitle: {
        ...typography.header,
        marginBottom: spacing.l,
        color: colors.text,
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: colors.primary,
        borderRadius: 16,
        padding: spacing.l,
        marginBottom: spacing.xl,
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    statBox: {
        alignItems: 'center',
    },
    separator: {
        width: 1,
        height: '80%',
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    statValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.white,
    },
    statLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 4,
    },
    sectionTitle: {
        ...typography.subheader,
        marginBottom: spacing.m,
        color: colors.text,
    },
    listContent: {
        paddingBottom: spacing.m,
    },
    historyCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.s,
        backgroundColor: colors.card,
    },
    workoutName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    workoutDate: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 2,
    },
    workoutDuration: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.primary,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: spacing.xl,
    },
    emptyText: {
        fontSize: 18,
        color: colors.textSecondary,
        marginBottom: spacing.s,
    },
    emptySubText: {
        fontSize: 14,
        color: colors.textSecondary,
        textAlign: 'center',
    },
});
