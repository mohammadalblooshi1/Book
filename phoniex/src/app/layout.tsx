import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PHONIEX Intelligence",
  description: "Book a meeting with PHONIEX Intelligence, your AI teammate for bookings.",
};

// The website's pages are the static PHONIEX pages in /public ("/" shows home.html).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0B0806", color: "#fff", fontFamily: "Inter, system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
