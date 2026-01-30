import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import { Header } from "./components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevMotors - Sua oficina especializada!",
  description: "Oficina de carros em São Paulo.",
  keywords: ["oficina", "carros", "oficina de carros", "manutenção de carros"],
  openGraph: {
    title: "DevMotors - Sua oficina especializada!",
    images: [`${process.env.PROJECT_URL}/logo.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const anoAtual = new Date().getFullYear();

  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <Header />

        {children}

        <footer style={{ marginTop: 54, marginBottom: 24 }}>
          <p style={{ textAlign: "center" }}>
            Todos os direitos reservados <strong>DevMotors</strong>® {anoAtual}
          </p>
        </footer>
      </body>
    </html>
  );
}
