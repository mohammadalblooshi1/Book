// Arabic first (the site opens in Emirati Arabic), English below.
const btn = { display: "inline-block", padding: "12px 22px", borderRadius: 12, textDecoration: "none", fontWeight: 600, margin: 6 } as const;

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: "32px 16px", background: "#0B0806", color: "#fff" }}>
      <div style={{ maxWidth: 520 }}>
        <section lang="ar" dir="rtl" style={{ fontFamily: "'Noto Kufi Arabic', Tahoma, system-ui, sans-serif" }}>
          <h1 style={{ fontSize: 30, margin: "0 0 18px" }}>ما لقينا هالصفحة</h1>
          <a href="/" style={{ ...btn, color: "#fff", background: "#F26B1D" }}>رجوع للرئيسية</a>
          <a href="/assistant.html" style={{ ...btn, color: "#fff", border: "1px solid #5A3A28" }}>كلّم المساعد</a>
        </section>
        <section lang="en" dir="ltr" style={{ marginTop: 28, color: "#BCA99B", fontSize: 15 }}>
          <p style={{ margin: "0 0 8px" }}>We couldn&apos;t find this page.</p>
          <a href="/" style={{ color: "#FF9F43", margin: "0 8px" }}>Back home</a>
          <a href="/assistant.html" style={{ color: "#FF9F43", margin: "0 8px" }}>Talk to the assistant</a>
        </section>
      </div>
    </main>
  );
}
