import Link from "next/link";
import { Container } from "@/app/components/Container";

export function DashboardHeader() {
  return (
    <Container>
      <header className="w-full bg-gray-900 my-4 p-3 rounded">
        <nav className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-white hover:font-bold duration-300"
          >
            Chamados
          </Link>

          <Link
            href="/dashboard/customers"
            className="text-white hover:font-bold duration-300"
          >
            Clientes
          </Link>
        </nav>
      </header>
    </Container>
  );
}