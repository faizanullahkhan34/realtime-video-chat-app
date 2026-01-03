import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { SocketProvider } from "./context/SocketContext";
import { useContext } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import Call from "./pages/Call";
import ProtectedRoute from "./components/ProtectedRoute";

import { CallProvider } from "./context/CallContext";
import CallNotification from "./components/call/CallNotification";

function AppRoutes() {
    const { user } = useContext(AuthContext);

    return (
        <>
            <CallNotification />
            <Routes>
                {/* Public Routes - Redirect to Home if already logged in */}
                <Route
                    path="/login"
                    element={user ? <Navigate to="/" replace /> : <Login />}
                />
                <Route
                    path="/register"
                    element={user ? <Navigate to="/" replace /> : <Register />}
                />

                {/* Protected Routes */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Chat />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/chat"
                    element={
                        <ProtectedRoute>
                            <Chat />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/call"
                    element={
                        <ProtectedRoute>
                            <Call />
                        </ProtectedRoute>
                    }
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <SocketProvider>
                <BrowserRouter>
                    <CallProvider>
                        <AppRoutes />
                    </CallProvider>
                </BrowserRouter>
            </SocketProvider>
        </AuthProvider>
    );
}

