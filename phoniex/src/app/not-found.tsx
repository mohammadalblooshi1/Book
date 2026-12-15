// English first (the site opens in English), Emirati Arabic below.
const btn = { display: "inline-block", padding: "12px 22px", borderRadius: 12, textDecoration: "none", fontWeight: 600, margin: 6 } as const;

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: "32px 16px", background: "#0B0806", color: "#fff" }}>
      <div style={{ maxWidth: 520 }}>
        <section lang="en" dir="ltr">
          <h1 style={{ fontSize: 30, margin: "0 0 18px" }}>We couldn&apos;t find this page</h1>
          <a href="/" style={{ ...btn, color: "#fff", background: "#F26B1D" }}>Back home</a>
          <a href="/assistant.html" style={{ ...btn, color: "#fff", border: "1px solid #5A3A28" }}>Try the assistant</a>
        </section>
        <section lang="ar" dir="rtl" style={{ marginTop: 28, color: "#BCA99B", fontSize: 15, fontFamily: "'Noto Kufi Arabic', Tahoma, system-ui, sans-serif" }}>
          <p style={{ margin: "0 0 8px" }}>ما لقينا هالصفحة.</p>
          <a href="/" style={{ color: "#FF9F43", margin: "0 8px" }}>رجوع للرئيسية</a>
          <a href="/assistant.html" style={{ color: "#FF9F43", margin: "0 8px" }}>كلّم المساعد</a>
        </section>
      </div>
    </main>
  );
}
