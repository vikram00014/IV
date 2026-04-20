"use client";

import { register } from "@/actions/auth";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, UserPlus } from "lucide-react";

export default function RegisterPage() {
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        startTransition(async () => {
            const result = await register({
                name: (form.elements.namedItem("name") as HTMLInputElement).value,
                email: (form.elements.namedItem("email") as HTMLInputElement).value,
                password: (form.elements.namedItem("password") as HTMLInputElement).value,
            });
            if (result?.error) {
                setError(result.error);
            } else {
                // Auto-login after registration
                const email = (form.elements.namedItem("email") as HTMLInputElement).value;
                const password = (form.elements.namedItem("password") as HTMLInputElement).value;
                const loginResult = await signIn("credentials", { email, password, redirect: false });
                if (loginResult?.error) {
                    router.push("/login");
                } else {
                    router.push("/");
                    router.refresh();
                }
            }
        });
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--background)",
                padding: "2rem",
            }}
        >
            <div style={{ width: "100%", maxWidth: "420px" }}>
                <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                    <Link href="/" style={{ textDecoration: "none" }}>
                        <h1 className="font-display text-gold-gradient" style={{ fontSize: "2.5rem", fontWeight: 600, letterSpacing: "0.08em" }}>
                            IV FASH
                        </h1>
                    </Link>
                    <p style={{ color: "var(--muted-foreground)", marginTop: "0.5rem", fontSize: "0.9rem" }}>
                        Join the community
                    </p>
                </div>

                <div className="glass" style={{ padding: "2.5rem", borderRadius: "var(--radius)" }}>
                    <h2 className="font-display" style={{ fontSize: "1.8rem", fontWeight: 400, marginBottom: "2rem" }}>Create Account</h2>

                    {error && (
                        <div style={{ padding: "0.75rem 1rem", background: "rgba(239,68,68,0.1)", border: "1px solid var(--destructive)", borderRadius: "var(--radius)", color: "var(--destructive)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                        <div>
                            <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                                Full Name
                            </label>
                            <input name="name" type="text" required className="input" placeholder="Vikram Singh" />
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                                Email
                            </label>
                            <input name="email" type="email" required className="input" placeholder="your@email.com" />
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                                Password
                            </label>
                            <div style={{ position: "relative" }}>
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className="input"
                                    placeholder="Min. 6 characters"
                                    style={{ paddingRight: "3rem" }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--muted)", cursor: "pointer" }}
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isPending}
                            className="btn-gold"
                            style={{ width: "100%", padding: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginTop: "0.5rem" }}
                        >
                            <UserPlus size={15} />
                            {isPending ? "Creating Account..." : "Create Account"}
                        </button>
                    </form>

                    <p style={{ textAlign: "center", marginTop: "2rem", color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
                        Already have an account?{" "}
                        <Link href="/login" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 500 }}>
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
