import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy 1st Monthversary | Umay & Cindi",
  description: "Special 1 Month Anniversary ASCII Art & Love Space for Umay & Cindi (LDR Edition)",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💌</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased selection:bg-rose-500 selection:text-white bg-[#090a12] text-slate-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
