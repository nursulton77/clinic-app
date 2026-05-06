
import { useNavigate } from "react-router-dom";
import {  useState } from "react";

export default function Dashboard() {
    const navigate = useNavigate();
    // Mock user data
    const [user] = useState({
        username: "admin",
        fullName: "Ali Valiyev",
        role: "Administrator",
        lastLogin: "2026-05-03 21:15",
    });

    const handleLogout = () => {
        // Mock logout
        navigate("/login");
    };

    return (
        <div style={{ minHeight: "100vh", background: "var(--accent-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{
                background: "#fff",
                borderRadius: 16,
                boxShadow: "0 4px 32px rgba(170,59,255,0.10)",
                padding: "2.5rem 2rem",
                minWidth: 380,
                maxWidth: 480,
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
            }}>
                <h1 style={{ color: "var(--accent)", fontWeight: 700, fontSize: 28, marginBottom: 12 }}>Dashboard</h1>
                <div style={{
                    background: "var(--accent-bg)",
                    borderRadius: 12,
                    padding: "18px 20px",
                    width: "100%",
                    marginBottom: 18,
                    textAlign: "center"
                }}>
                    <div style={{ fontSize: 20, fontWeight: 600, color: "var(--text-h)", marginBottom: 4 }}>
                        Xush kelibsiz, {user.fullName}!
                    </div>
                    <div style={{ color: "#888", fontSize: 15 }}>Foydalanuvchi: <b>{user.username}</b></div>
                    <div style={{ color: "#888", fontSize: 15 }}>Rol: <b>{user.role}</b></div>
                    <div style={{ color: "#888", fontSize: 15 }}>Oxirgi kirish: {user.lastLogin}</div>
                </div>
                <button
                    onClick={handleLogout}
                    style={{
                        background: "var(--accent)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                        padding: "12px 0",
                        fontWeight: 600,
                        fontSize: 18,
                        width: "100%",
                        cursor: "pointer",
                        boxShadow: "0 2px 8px rgba(170,59,255,0.10)",
                        marginTop: 10,
                        transition: "background 0.2s, box-shadow 0.2s",
                    }}
                >
                    Chiqish
                </button>
            </div>
        </div>
    );
}