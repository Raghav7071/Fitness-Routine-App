import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Button from '../components/Button';
import { spacing, typography } from '../utils/theme';

export default function AuthScreen() {
    const { login, guestLogin } = useAuth();
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = getStyles(colors);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        login(email, password);
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <View style={styles.content}>
                <Text style={styles.title}>Fitness Routine</Text>
                <Text style={styles.subtitle}>Track your workouts, achieve your goals.</Text>

                <View style={styles.form}>
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        placeholderTextColor={colors.textSecondary}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor={colors.textSecondary}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />

                    <Button title="Login" onPress={handleLogin} style={styles.button} />
                    <Button title="Continue as Guest" onPress={guestLogin} type="outline" style={styles.button} />
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
    },
    content: {
        padding: spacing.l,
        alignItems: 'center',
    },
    title: {
        ...typography.header,
        color: colors.primary,
        marginBottom: spacing.s,
    },
    subtitle: {
        ...typography.body,
        color: colors.textSecondary,
        marginBottom: spacing.xl,
        textAlign: 'center',
    },
    form: {
        width: '100%',
    },
    input: {
        backgroundColor: colors.card,
        borderRadius: 8,
        padding: spacing.m,
        marginBottom: spacing.m,
        fontSize: 16,
        color: colors.text,
    },
    button: {
        marginBottom: spacing.m,
        width: '100%',
    },
});
