import React from 'react';
import { View, StyleSheet } from 'react-native';
import { spacing } from '../utils/theme';
import { useTheme } from '../context/ThemeContext';

export default function Card({ children, style }) {
    const { theme } = useTheme();
    const { colors } = theme;

    return (
        <View style={[styles.card, { backgroundColor: colors.card }, style]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        padding: spacing.m,
        marginVertical: spacing.s,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        // Elevation for Android
        elevation: 3,
    },
});
