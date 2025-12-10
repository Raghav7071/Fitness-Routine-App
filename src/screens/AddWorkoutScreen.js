import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useWorkout } from '../context/WorkoutContext';
import Button from '../components/Button';
import { spacing, typography } from '../utils/theme';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function AddWorkoutScreen({ navigation }) {
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = getStyles(colors);

    const { addCustomWorkout } = useWorkout();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [exercises, setExercises] = useState([]);

    // Temp state for new exercise input
    const [exName, setExName] = useState('');
    const [exReps, setExReps] = useState('');
    const [exSets, setExSets] = useState('');

    const addExercise = () => {
        if (!exName || !exReps) {
            Alert.alert("Missing Info", "Please enter exercise name and reps.");
            return;
        }
        const newEx = {
            id: Date.now().toString(),
            name: exName,
            reps: exReps,
            sets: exSets || '3', // Default sets
            type: 'reps'
        };
        setExercises([...exercises, newEx]);
        setExName('');
        setExReps('');
        setExSets('');
    };

    const removeExercise = (id) => {
        setExercises(exercises.filter(e => e.id !== id));
    };

    const handleSave = async () => {
        if (!title || exercises.length === 0) {
            Alert.alert("Incomplete", "Please add a title and at least one exercise.");
            return;
        }

        const newWorkout = {
            id: Date.now().toString(),
            title,
            description: description || 'Custom Workout',
            duration: exercises.length * 5, // Approx 5 min per exercise
            difficulty: 'Custom',
            exercises
        };

        await addCustomWorkout(newWorkout);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Icon name="close" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Workout</Text>
                <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
                    <Text style={styles.saveText}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Workout Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. Morning Blast"
                        placeholderTextColor={colors.textSecondary}
                        value={title}
                        onChangeText={setTitle}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Description</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Optional description"
                        placeholderTextColor={colors.textSecondary}
                        value={description}
                        onChangeText={setDescription}
                    />
                </View>

                <Text style={styles.sectionTitle}>Exercises ({exercises.length})</Text>

                {exercises.map((ex, i) => (
                    <View key={ex.id} style={styles.exerciseItem}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.exName}>{i + 1}. {ex.name}</Text>
                            <Text style={styles.exMeta}>{ex.sets} sets x {ex.reps}</Text>
                        </View>
                        <TouchableOpacity onPress={() => removeExercise(ex.id)}>
                            <Icon name="delete" size={24} color={colors.danger} />
                        </TouchableOpacity>
                    </View>
                ))}

                <View style={styles.addExForm}>
                    <Text style={styles.label}>Add Exercise</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Name (e.g. Pushups)"
                        placeholderTextColor={colors.textSecondary}
                        value={exName}
                        onChangeText={setExName}
                    />
                    <View style={styles.row}>
                        <TextInput
                            style={[styles.input, { flex: 1, marginRight: spacing.s }]}
                            placeholder="Sets (e.g. 3)"
                            placeholderTextColor={colors.textSecondary}
                            value={exSets}
                            onChangeText={setExSets}
                            keyboardType="numeric"
                        />
                        <TextInput
                            style={[styles.input, { flex: 1 }]}
                            placeholder="Reps (e.g. 12)"
                            placeholderTextColor={colors.textSecondary}
                            value={exReps}
                            onChangeText={setExReps}
                        />
                    </View>
                    <Button title="Add Exercise" onPress={addExercise} type="outline" />
                </View>

            </ScrollView>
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
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    saveText: {
        fontWeight: 'bold',
        color: colors.primary,
        fontSize: 16,
    },
    content: {
        padding: spacing.m,
        paddingBottom: 40,
    },
    inputGroup: {
        marginBottom: spacing.m,
    },
    label: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: spacing.s,
    },
    input: {
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 8,
        fontSize: 16,
        color: colors.text,
        borderWidth: 1,
        borderColor: colors.border,
    },
    sectionTitle: {
        ...typography.subheader,
        color: colors.text,
        marginTop: spacing.m,
        marginBottom: spacing.s,
    },
    exerciseItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 8,
        marginBottom: spacing.s,
        borderWidth: 1,
        borderColor: colors.border,
    },
    exName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    exMeta: {
        color: colors.textSecondary,
    },
    addExForm: {
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 12,
        marginTop: spacing.m,
        borderWidth: 1,
        borderColor: colors.border,
    },
    row: {
        flexDirection: 'row',
        marginBottom: spacing.m,
    },
});
