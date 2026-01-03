import { createContext, useState, useEffect, ReactNode } from "react";
import { getUserFromStorage, saveUserToStorage, clearUserStorage } from "../utils/storage";

interface AuthContextProps {
    user: any;
    login: (userData: any) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextProps>({
    user: null,
    login: () => { },
    logout: () => { }
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<any>(getUserFromStorage());

    const login = (data: any) => {
        saveUserToStorage(data);
        setUser(data);
    };

    const logout = () => {
        clearUserStorage();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
