import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <main style={{ paddingTop: "72px", minHeight: "100vh" }}>
                {children}
            </main>
            <Footer />
        </>
    );
}
