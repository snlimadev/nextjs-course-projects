import type { Metadata } from "next";
import { DashboardHeader } from "./components/DashboardHeader";

export const metadata: Metadata = {
  title: "Dev Controle - Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <DashboardHeader />

      {children}
    </>
  );
}