import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { spacing, typography } from '../utils/theme';
import { useTheme } from '../context/ThemeContext';
import { useWorkout } from '../context/WorkoutContext';
import Card from '../components/Card';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function WorkoutListScreen({ navigation }) {
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = getStyles(colors);

    const { workouts } = useWorkout();

    const renderItem = ({ item }) => (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ExerciseDetails', { workout: item })}
        >
            <Card style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.title}>{item.title}</Text>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.difficulty}</Text>
                    </View>
                </View>

                <Text style={styles.description} numberOfLines={2}>
                    {item.description}
                </Text>

                <View style={styles.metaContainer}>
                    <View style={styles.metaItem}>
                        <Icon name="timer" size={16} color={colors.textSecondary} />
                        <Text style={styles.metaText}>{item.duration} min</Text>
                    </View>
                    <View style={styles.metaItem}>
                        <Icon name="fitness-center" size={16} color={colors.textSecondary} />
                        <Text style={styles.metaText}>{item.exercises.length} Exercises</Text>
                    </View>
                </View>
            </Card>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Icon name="arrow-back" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Workouts</Text>
                <TouchableOpacity onPress={() => navigation.navigate('AddWorkout')} style={styles.addButton}>
                    <Icon name="add" size={28} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={workouts}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.m,
        paddingTop: spacing.xl,
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        ...typography.subheader,
        color: colors.text,
        flex: 1,
        marginLeft: spacing.m,
    },
    addButton: {
        padding: 4,
    },
    listContent: {
        padding: spacing.m,
    },
    card: {
        marginBottom: spacing.m,
        backgroundColor: colors.card,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.s,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    badge: {
        backgroundColor: colors.background === '#000000' ? '#333' : '#F2F2F7',
        paddingHorizontal: spacing.s,
        paddingVertical: spacing.xs,
        borderRadius: 4,
    },
    badgeText: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: '600',
    },
    description: {
        color: colors.textSecondary,
        marginBottom: spacing.m,
    },
    metaContainer: {
        flexDirection: 'row',
        gap: spacing.l,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    metaText: {
        fontSize: 14,
        color: colors.textSecondary,
    },
});
