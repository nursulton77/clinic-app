
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    // Mock login function
    const mockLogin = (user: string, pass: string) => {
        // Demo: only allow user: admin, pass: 123456
        return user === "admin" && pass === "123456";
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setTimeout(() => {
            const success = mockLogin(username, password);
            setLoading(false);
            if (success) {
                navigate("/dashboard");
            } else {
                setError("Login yoki parol noto‘g‘ri");
            }
        }, 900);
    };

    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--accent-bg)" }}>
            <form
                onSubmit={handleLogin}
                style={{
                    background: "#fff",
                    padding: "2.5rem 2rem",
                    borderRadius: "16px",
                    boxShadow: "0 4px 32px rgba(170,59,255,0.10)",
                    minWidth: 340,
                    display: "flex",
                    flexDirection: "column",
                    gap: 20,
                }}
            >
                <h2 style={{ color: "var(--accent)", textAlign: "center", marginBottom: 24, fontWeight: 700, fontSize: 28 }}>Kirish</h2>
                <input
                    className="input"
                    placeholder="Foydalanuvchi nomi"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    style={{
                        padding: "12px 16px",
                        borderRadius: 8,
                        border: "1px solid var(--border)",
                        marginBottom: 16,
                        fontSize: 16,
                        outline: "none",
                    }}
                />
                <input
                    className="input"
                    type="password"
                    placeholder="Parol"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    style={{
                        padding: "12px 16px",
                        borderRadius: 8,
                        border: "1px solid var(--border)",
                        marginBottom: 16,
                        fontSize: 16,
                        outline: "none",
                    }}
                />
                {error && <div style={{ color: "#e53935", marginBottom: 12, textAlign: "center" }}>{error}</div>}
                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        background: "var(--accent)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                        padding: "12px 0",
                        fontWeight: 600,
                        fontSize: 18,
                        cursor: loading ? "not-allowed" : "pointer",
                        boxShadow: loading ? "none" : "0 2px 8px rgba(170,59,255,0.10)",
                        transition: "background 0.2s, box-shadow 0.2s",
                    }}
                >
                    {loading ? "Yuklanmoqda..." : "Kirish"}
                </button>
                <div style={{ marginTop: 18, color: "#888", fontSize: 14, textAlign: "center" }}>
                    Demo uchun: <b>admin</b> / <b>123456</b>
                </div>
            </form>
        </div>
    );
}
