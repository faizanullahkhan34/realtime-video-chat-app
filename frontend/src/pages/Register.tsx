import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api";

export default function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await registerUser(form);
            if (res.data.error) {
                setError(res.data.error);
            } else {
                navigate("/login");
            }
        } catch (err: any) {
            setError(err.response?.data?.error || "Registration failed");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Create Account</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    {error && <p style={styles.error}>{error}</p>}
                    <input
                        style={styles.input}
                        placeholder="Username"
                        required
                        onChange={e => setForm({ ...form, username: e.target.value })}
                    />
                    <input
                        style={styles.input}
                        type="email"
                        placeholder="Email"
                        required
                        onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                    <input
                        style={styles.input}
                        placeholder="Password"
                        type="password"
                        required
                        onChange={e => setForm({ ...form, password: e.target.value })}
                    />
                    <button type="submit" style={styles.button}>Register</button>
                    <p style={styles.footer}>
                        Already have an account? <span style={styles.link} onClick={() => navigate("/login")}>Login</span>
                    </p>
                </form>
            </div>
        </div>
    );
}

const styles = {
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    card: {
        background: "white",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "400px",
    },
    title: {
        textAlign: "center" as const,
        marginBottom: "1.5rem",
        color: "#333",
    },
    form: {
        display: "flex",
        flexDirection: "column" as const,
        gap: "1rem",
    },
    input: {
        padding: "0.8rem",
        borderRadius: "6px",
        border: "1px solid #ddd",
        fontSize: "1rem",
    },
    button: {
        padding: "0.8rem",
        background: "#667eea",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "1rem",
        fontWeight: "bold",
    },
    error: {
        color: "red",
        fontSize: "0.9rem",
        textAlign: "center" as const,
    },
    footer: {
        textAlign: "center" as const,
        marginTop: "1rem",
        fontSize: "0.9rem",
    },
    link: {
        color: "#667eea",
        cursor: "pointer",
        fontWeight: "bold",
    }
};

