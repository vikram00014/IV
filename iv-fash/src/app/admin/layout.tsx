import AdminSidebar from "@/components/admin-sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            <AdminSidebar />
            <main
                style={{
                    flex: 1,
                    marginLeft: "240px",
                    background: "var(--background)",
                    minHeight: "100vh",
                    padding: "2.5rem",
                }}
            >
                {children}
            </main>
        </div>
    );
}
