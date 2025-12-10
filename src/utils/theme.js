export const spacing = {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 40,
};

export const typography = {
    header: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    subheader: {
        fontSize: 20,
        fontWeight: '600',
    },
    body: {
        fontSize: 16,
        fontWeight: 'normal',
    },
    caption: {
        fontSize: 12,
    },
};

export const lightTheme = {
    dark: false,
    colors: {
        primary: '#007AFF',
        secondary: '#5856D6',
        background: '#F2F2F7', // Slightly off-white for better contrast
        card: '#FFFFFF',
        text: '#000000',
        textSecondary: '#8E8E93',
        border: '#C7C7CC',
        success: '#34C759',
        danger: '#FF3B30',
        white: '#FFFFFF',
        tint: '#007AFF',
    },
};

export const darkTheme = {
    dark: true,
    colors: {
        primary: '#0A84FF',
        secondary: '#5E5CE6',
        background: '#000000',
        card: '#1C1C1E',
        text: '#FFFFFF',
        textSecondary: '#8E8E93',
        border: '#38383A',
        success: '#30D158',
        danger: '#FF453A',
        white: '#FFFFFF',
        tint: '#0A84FF',
    },
};

// Default export for backward compatibility during migration
export const colors = lightTheme.colors;
