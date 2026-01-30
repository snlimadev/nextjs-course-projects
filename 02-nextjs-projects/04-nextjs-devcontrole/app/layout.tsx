import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./providers/AuthProvider";
import { TicketModalProvider } from "./providers/TicketModalProvider";
import { Header } from "./components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dev Controle - Seu sistema de gerenciamento!",
  description: "Gerencie seus clientes e atendimentos de forma fácil.",
  openGraph: {
    title: "Dev Controle - Seu sistema de gerenciamento!",
    images: [`${process.env.HOST_URL}/assets/hero.svg`],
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
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <AuthProvider>
          <TicketModalProvider>
            <Header />

            {children}
          </TicketModalProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
