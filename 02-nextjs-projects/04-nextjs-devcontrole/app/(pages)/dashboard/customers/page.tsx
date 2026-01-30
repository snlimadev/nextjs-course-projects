import { redirect } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";
import { CustomerProps } from "@/app/types/customer.type";
import { Container } from "@/app/components/Container";
import { CardCustomer } from "./components/CardCustomer";

export default async function Customers() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/");
  }

  let customers: CustomerProps[] = [];

  try {
    customers = await prisma.customer.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        name: "asc",
      },
    });
  } catch (err) {
    console.error("Erro ao listar os clientes: ", err);

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      switch (err.code) {
        default:
          throw new Error("Erro ao realizar operação no banco de dados.");
      }
    } else {
      throw new Error("Ocorreu um erro inesperado ao listar os clientes.");
    }
  }

  return (
    <Container>
      <main className="mt-9 mb-2">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            Meus clientes
          </h1>

          <Link
            href="/dashboard/customers/new-customer"
            className="bg-blue-500 text-white px-4 py-1 rounded"
          >
            Novo cliente
          </Link>
        </div>

        <section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5
            mx-2"
        >
          {customers.map((customer) => (
            <CardCustomer
              key={customer.id}
              customer={customer}
            />
          ))}
        </section>

        {customers.length === 0 && (
          <p className="flex justify-center mt-5">
            Você ainda não cadastrou nenhum cliente!
          </p>
        )}
      </main>
    </Container>
  );
}