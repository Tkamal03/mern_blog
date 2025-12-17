import { createContext, useEffect, useState } from "react";
import api from "../axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await api.get("/users/self");
                setUser(res.data);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    const register = async (username, email, password) => {
        try {
            await api.post("/users/register", { username, email, password });
            // After register, fetch current user from cookie
            const res = await api.get("/users/self");
            setUser(res.data);
            return true;
        } catch (error) {
            setUser(null);
            throw error;
        }
    };

    const login = async (email, password) => {
        try {
            await api.post("/users/auth", { email, password });
            const res = await api.get("/users/self"); // fetch fresh user after login
            setUser(res.data);
        }
        catch {
            setUser(null);
            return false; // can use this in UI to show error
        }
    };

    const logout = async () => {
        await api.post("/users/logout");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, setUser, loading, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};