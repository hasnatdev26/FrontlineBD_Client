import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useUser from "../Hooks/useUser";
import logo from "../../src/assets/Logo/logo.png";

const AdminLogin = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { setUser } = useUser();
    const [email, setEmail] = useState("hasnatevan59@gmail.com");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (isLoading) return;
        setIsLoading(true);

        try {
            const response = await fetch("https://koly-server-umber.vercel.app/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ email: email.trim(), password }),
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok || !data.user) {
                await Swal.fire({
                    icon: "error",
                    title: "Login failed",
                    text: data.message || "Check your email and password, then try again.",
                    confirmButtonColor: "#2563EB",
                });
                return;
            }

            if (data.user.role?.toLowerCase() !== "admin") {
                await Swal.fire({
                    icon: "error",
                    title: "Admin access only",
                    text: "This account does not have administrator access.",
                    confirmButtonColor: "#2563EB",
                });
                return;
            }

            if (data.token) {
                localStorage.setItem("access-token", data.token);
                localStorage.setItem("token", data.token);
            }
            setUser(data.user);
            navigate(location.pathname, { replace: true });
        } catch (error) {
            console.error("Admin login error:", error);
            await Swal.fire({
                icon: "error",
                title: "Connection error",
                text: "Unable to connect to the server. Please try again.",
                confirmButtonColor: "#2563EB",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="flex min-h-[100dvh] w-full items-center justify-center bg-gray-50 px-4">
            <form onSubmit={handleSubmit} className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <img src={logo} alt="FrontlineBD" className="mx-auto mb-5 h-20 w-auto object-contain" />
                <h1 className="text-center text-2xl font-bold text-gray-900">Admin Login</h1>
                <p className="mt-2 text-center text-sm text-gray-500">Sign in to open the control panel.</p>

                <label htmlFor="admin-email" className="mt-6 block text-sm font-medium text-gray-700">Email</label>
                <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <label htmlFor="admin-password" className="mt-4 block text-sm font-medium text-gray-700">Password</label>
                <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <button type="submit" disabled={isLoading} className="mt-6 w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60">
                    {isLoading ? "Signing in…" : "Sign in to Control Panel"}
                </button>
            </form>
        </main>
    );
};

export default AdminLogin;
