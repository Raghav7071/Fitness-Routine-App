import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { spacing, typography } from '../utils/theme';
import { useTheme } from '../context/ThemeContext';

export default function Button({ title, onPress, type = 'primary', style, textStyle: customTextStyle }) {
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = getStyles(colors);

    const isPrimary = type === 'primary';
    const containerStyle = [
        styles.container,
        isPrimary ? styles.primaryContainer : styles.outlineContainer,
        style,
    ];
    const textStyle = [
        styles.text,
        isPrimary ? styles.primaryText : styles.outlineText,
        customTextStyle,
    ];

    return (
        <TouchableOpacity style={containerStyle} onPress={onPress}>
            <Text style={textStyle}>{title}</Text>
        </TouchableOpacity>
    );
}

const getStyles = (colors) => StyleSheet.create({
    container: {
        paddingVertical: spacing.m,
        paddingHorizontal: spacing.l,
        borderRadius: 8, // Rounded corners
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 150,
    },
    primaryContainer: {
        backgroundColor: colors.primary,
    },
    outlineContainer: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.primary,
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
    primaryText: {
        color: colors.white,
    },
    outlineText: {
        color: colors.primary,
    },
});
