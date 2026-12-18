import "./UserLogin.css";
import { useState } from "react";

function UserLogin() {
    const [userName, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            const response = await fetch("https://api.emiyanet.com/api/v1/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username: userName, password }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || data.detail || "Login failed. Check your credentials.");
            const token = data.token ?? data.access_token ?? data.jwt;
            if (!token) throw new Error("Login succeeded, but the response did not include a token.");

            const secure = window.location.protocol === "https:" ? "; Secure" : "";
            document.cookie = `auth_token=${encodeURIComponent(token)}; Path=/; Max-Age=86400; SameSite=Lax${secure}`;
            window.location.assign("/");
        } catch (err) {
            setError(err.message || "Unable to log in. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="login-page">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Log in</h2>
                <label htmlFor="username">Username</label>
                <input id="username" name="username" autoComplete="username" value={userName} onChange={(e) => setUsername(e.target.value)} required />
                <label htmlFor="password">Password</label>
                <input id="password" name="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                {error && <p className="login-error" role="alert">{error}</p>}
                <button type="submit" disabled={submitting}>{submitting ? "Logging in…" : "Log in"}</button>
            </form>
        </main>
    )
}

export default UserLogin;