import React from 'react';
import { View, Text, StyleSheet, Switch, Alert, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Button from '../components/Button';
import { spacing, typography } from '../utils/theme';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const { theme, isDarkMode, toggleTheme } = useTheme();
    const { colors } = theme;

    const handleLogout = () => {
        Alert.alert("Log Out", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            { text: "Log Out", style: "destructive", onPress: logout }
        ]);
    };

    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'G'}</Text>
                </View>
                <Text style={styles.name}>{user?.name || 'Guest User'}</Text>
                <Text style={styles.email}>{user?.email || 'guest@fitness.app'}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Settings</Text>

                <View style={styles.row}>
                    <View style={styles.rowLabel}>
                        <Icon name="dark-mode" size={24} color={colors.text} />
                        <Text style={styles.rowText}>Dark Mode</Text>
                    </View>
                    <Switch
                        value={isDarkMode}
                        onValueChange={toggleTheme}
                        trackColor={{ false: "#767577", true: colors.primary }}
                    />
                </View>

                <View style={styles.row}>
                    <View style={styles.rowLabel}>
                        <Icon name="notifications" size={24} color={colors.text} />
                        <Text style={styles.rowText}>Notifications</Text>
                    </View>
                    <Switch value={true} trackColor={{ false: "#767577", true: colors.primary }} />
                </View>
            </View>

            <View style={styles.logoutContainer}>
                <Button title="Log Out" onPress={handleLogout} type="outline" style={{ borderColor: colors.danger }}
                    textStyle={{ color: colors.danger }} // We might need to pass custom text style to Button if not supported
                />
            </View>
        </View>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.l,
        paddingTop: spacing.xl + 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.m,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.white,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
    },
    email: {
        fontSize: 14,
        color: colors.textSecondary, // Often same color in dark mode or lighter
    },
    section: {
        marginBottom: spacing.xl,
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: spacing.m,
    },
    sectionTitle: {
        ...typography.subheader,
        marginBottom: spacing.m,
        color: colors.text,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    rowLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.m,
    },
    rowText: {
        fontSize: 16,
        color: colors.text,
    },
    logoutContainer: {
        marginTop: 'auto',
    },
});
