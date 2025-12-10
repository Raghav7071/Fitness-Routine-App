import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for persisted user session
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            const userData = await AsyncStorage.getItem('@user_session');
            if (userData) {
                setUser(JSON.parse(userData));
            }
        } catch (e) {
            console.error('Failed to load user', e);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email, password) => {
        // Mock login logic
        const mockUser = { id: '1', email, name: 'Fitness User', isGuest: false };
        setUser(mockUser);
        try {
            await AsyncStorage.setItem('@user_session', JSON.stringify(mockUser));
        } catch (e) {
            console.error('Failed to save user', e);
        }
    };

    const guestLogin = async () => {
        const guestUser = { id: 'guest', name: 'Guest', isGuest: true };
        setUser(guestUser);
        try {
            await AsyncStorage.setItem('@user_session', JSON.stringify(guestUser));
        } catch (e) {
            console.error('Failed to save guest user', e);
        }
    };

    const logout = async () => {
        setUser(null);
        try {
            await AsyncStorage.removeItem('@user_session');
        } catch (e) {
            console.error('Failed to remove user', e);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, guestLogin, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
