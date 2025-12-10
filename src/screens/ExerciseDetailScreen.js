import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { spacing, typography } from '../utils/theme';
import { useTheme } from '../context/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Button from '../components/Button';

export default function ExerciseDetailScreen({ route, navigation }) {
    const { workout } = route.params;
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Icon name="arrow-back" size={24} color={colors.white} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}></Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>{workout.title}</Text>
                <Text style={styles.description}>{workout.description}</Text>

                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{workout.duration} min</Text>
                        <Text style={styles.statLabel}>Duration</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{workout.difficulty}</Text>
                        <Text style={styles.statLabel}>Level</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{workout.exercises.length}</Text>
                        <Text style={styles.statLabel}>Exercises</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Exercises</Text>
                {workout.exercises.map((exercise, index) => (
                    <View key={exercise.id} style={styles.exerciseItem}>
                        <View style={styles.exerciseIndex}>
                            <Text style={styles.indexText}>{index + 1}</Text>
                        </View>
                        <View style={styles.exerciseContent}>
                            <Text style={styles.exerciseName}>{exercise.name}</Text>
                            <Text style={styles.exerciseMeta}>
                                {exercise.sets} sets • {exercise.reps}
                            </Text>
                        </View>
                        {exercise.type === 'timed' && (
                            <Icon name="timer" size={20} color={colors.textSecondary} />
                        )}
                    </View>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    title="Start Workout"
                    onPress={() => navigation.navigate('WorkoutPlayer', { workout })}
                    style={styles.startButton}
                    textStyle={{ color: colors.white }}
                />
            </View>
        </View>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        height: 150, // Banner-like header
        backgroundColor: colors.primary,
        padding: spacing.m,
        paddingTop: spacing.xl + 20,
        justifyContent: 'flex-start',
    },
    backButton: {
        position: 'absolute',
        top: spacing.xl + 10,
        left: spacing.m,
        zIndex: 10,
        padding: 8,
    },
    scrollContent: {
        padding: spacing.l,
        paddingBottom: 100, // Space for footer
    },
    title: {
        ...typography.header,
        color: colors.text,
        marginBottom: spacing.s,
        marginTop: spacing.s,
    },
    description: {
        ...typography.body,
        color: colors.textSecondary,
        marginBottom: spacing.l,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.xl,
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 12,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
    },
    statLabel: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    sectionTitle: {
        ...typography.subheader,
        marginBottom: spacing.m,
        color: colors.text,
    },
    exerciseItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.m,
        paddingVertical: spacing.s,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    exerciseIndex: {
        width: 30,
        height: 30,
        backgroundColor: colors.card,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.m,
    },
    indexText: {
        fontWeight: 'bold',
        color: colors.textSecondary,
    },
    exerciseContent: {
        flex: 1,
    },
    exerciseName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    exerciseMeta: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: spacing.l,
        backgroundColor: colors.background,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    startButton: {
        width: '100%',
    },
});
