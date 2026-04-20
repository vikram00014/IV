"use client";

import Link from "next/link";
import { Instagram, Twitter, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer
            style={{
                background: "var(--card)",
                borderTop: "1px solid var(--border)",
                marginTop: "5rem",
            }}
        >
            <div className="container-site">
                {/* Top section */}
                <div
                    style={{
                        paddingTop: "4rem",
                        paddingBottom: "3rem",
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr 1fr 1fr",
                        gap: "3rem",
                    }}
                >
                    {/* Brand */}
                    <div>
                        <h3 className="font-display text-gold-gradient" style={{ fontSize: "2rem", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "1rem" }}>
                            IV FASH
                        </h3>
                        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem", lineHeight: 1.8, maxWidth: "280px" }}>
                            Premium fashion crafted for the discerning individual. Each piece a testament to timeless style.
                        </p>
                        <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                            {[Instagram, Twitter, Mail].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        width: "36px",
                                        height: "36px",
                                        border: "1px solid var(--border)",
                                        borderRadius: "50%",
                                        color: "var(--muted-foreground)",
                                        transition: "all 0.2s",
                                        textDecoration: "none",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = "var(--accent)";
                                        e.currentTarget.style.color = "var(--accent)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = "var(--border)";
                                        e.currentTarget.style.color = "var(--muted-foreground)";
                                    }}
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "1.25rem", fontFamily: "Inter" }}>
                            Shop
                        </h4>
                        {["New Arrivals", "Women", "Men", "Accessories", "Sale"].map((item) => (
                            <Link
                                key={item}
                                href={`/products?category=${item.toLowerCase().replace(" ", "-")}`}
                                style={{
                                    display: "block",
                                    color: "var(--muted-foreground)",
                                    textDecoration: "none",
                                    fontSize: "0.875rem",
                                    marginBottom: "0.65rem",
                                    transition: "color 0.2s",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    {/* Company */}
                    <div>
                        <h4 style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "1.25rem", fontFamily: "Inter" }}>
                            Company
                        </h4>
                        {["About Us", "Careers", "Press", "Sustainability", "Contact"].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                style={{
                                    display: "block",
                                    color: "var(--muted-foreground)",
                                    textDecoration: "none",
                                    fontSize: "0.875rem",
                                    marginBottom: "0.65rem",
                                    transition: "color 0.2s",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    {/* Help */}
                    <div>
                        <h4 style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "1.25rem", fontFamily: "Inter" }}>
                            Help
                        </h4>
                        {["FAQs", "Shipping & Returns", "Size Guide", "Track Order", "Privacy Policy"].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                style={{
                                    display: "block",
                                    color: "var(--muted-foreground)",
                                    textDecoration: "none",
                                    fontSize: "0.875rem",
                                    marginBottom: "0.65rem",
                                    transition: "color 0.2s",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Bottom */}
                <div
                    style={{
                        borderTop: "1px solid var(--border)",
                        paddingTop: "1.5rem",
                        paddingBottom: "1.5rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "1rem",
                    }}
                >
                    <p style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
                        © 2026 IV FASH. All rights reserved.
                    </p>
                    <p style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
                        Crafted with care in India 🇮🇳
                    </p>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          footer [style*="grid-template-columns: 2fr 1fr 1fr 1fr"] {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          footer [style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </footer>
    );
}
