import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post(
                `/auth/login?email=${email}&password=${password}`
            );

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            if (res.data.user.role === "Admin") {
                navigate("/admin");
            } else if (res.data.user.role === "Partner") {
                navigate("/partner");
            }
        } catch {
            alert("Invalid credentials");
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <input
                placeholder="Email"
                onChange={e => setEmail(e.target.value)}
            />
            <input
                placeholder="Password"
                type="password"
                onChange={e => setPassword(e.target.value)}
            />
            <button>Login</button>
            <p>
                <a href="/register/admin">Register Admin</a>
            </p>
            <p>
                <a href="/register/partner">Register Partner</a>
            </p>
        </form>
    );
}