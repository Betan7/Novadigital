import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nova Digital Colombia | Desarrollo de Software a la Medida",
  description:
    "Nova Digital Colombia — Empresa líder en desarrollo de software a la medida, automatización de procesos e inteligencia artificial. Transformamos tu negocio con tecnología.",
  keywords:
    "desarrollo de software, automatización, inteligencia artificial, apps móviles, Colombia, web development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
