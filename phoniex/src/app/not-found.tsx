export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 32 }}>
      <div>
        <h1 style={{ fontSize: 32, margin: "0 0 16px" }}>Page not found</h1>
        <a href="/" style={{ color: "#fff", background: "#F26B1D", padding: "12px 22px", borderRadius: 12, textDecoration: "none", fontWeight: 600 }}>
          Go to PHONIEX Intelligence
        </a>
      </div>
    </main>
  );
}
