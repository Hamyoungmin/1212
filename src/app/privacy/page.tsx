import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "12rem 2rem 4rem" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem", color: "#3B3836" }}>개인정보처리방침</h1>
        <div style={{ lineHeight: "1.8", color: "#666" }}>
          <p>개인정보처리방침 내용이 여기에 표시됩니다.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

