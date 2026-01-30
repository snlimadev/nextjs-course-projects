import { redirect } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { Container } from "@/app/components/Container";
import { NewCustomerForm } from "../components/NewCustomerForm";

export default async function NewCustomer() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/");
  }

  return (
    <Container>
      <main className="flex flex-col mt-9 mb-2">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/customers"
            className="bg-gray-900 px-4 py-1 text-white rounded"
          >
            Voltar
          </Link>

          <h1 className="text-3xl font-bold">
            Novo cliente
          </h1>
        </div>

        <NewCustomerForm />
      </main>
    </Container>
  );
}