export const metadata = {
  title: "Financial Dashboard",
  description: "Next.js 14 Financial Dashboard with Tailwind and Chart.js",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
