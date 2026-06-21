import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Customer Churn Analytics System",
  description: "Advanced customer churn prediction and analytics dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
