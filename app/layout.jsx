import "./globals.css";

export const metadata = {
  title: "Rishi Chhabra | Portfolio",
  description: "Developer Portfolio – Neon Cyber Premium",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white overflow-x-hidden relative">
        {children}
      </body>
    </html>
  );
}