import "./globals.css";

export const metadata = {
  title: "School Management System",
  description: "Manage school information",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: "1rem", backgroundColor: "#1d1d1d" }}>
          <a href="/" style={{ marginRight: "1rem" }}>
            Home
          </a>
          <a href="/add-school" style={{ marginRight: "1rem" }}>
            Add School
          </a>
          <a href="/show-schools">View Schools</a>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
