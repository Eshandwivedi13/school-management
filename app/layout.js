import Link from "next/link";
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
          <Link href="/" style={{ marginRight: "1rem" }}>
            Home
          </Link>
          <Link href="/add-school" style={{ marginRight: "1rem" }}>
            Add School
          </Link>
          <Link href="/show-schools">View Schools</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
