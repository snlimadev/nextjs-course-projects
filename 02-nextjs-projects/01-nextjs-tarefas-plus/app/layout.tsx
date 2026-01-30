import type { Metadata } from "next";
import { Roboto, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./providers";
import Header from "./components/Header";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tarefas+ | Organize suas tarefas de forma fácil!",
  description: "Organize suas tarefas de forma fácil.",
  keywords: ["tarefas", "organizar", "organizar tarefas"],
  openGraph: {
    title: "Tarefas+ | Organize suas tarefas de forma fácil!",
    images: [`${process.env.PROJECT_URL}/assets/hero.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${roboto.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          <div className="h-screen flex flex-col">
            <header className="w-full h-20 fixed top-0 z-50">
              <Header />
            </header>

            <main className="flex-1 pt-20">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}