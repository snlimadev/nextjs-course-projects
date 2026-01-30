import { redirect } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";
import { CustomerProps } from "@/app/types/customer.type";
import { Container } from "@/app/components/Container";

export default async function NewTicket() {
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

  const handleRegisterTicket = async (formData: FormData) => {
    "use server";

    const title = formData.get("title")?.toString().trim();
    const description = formData.get("description")?.toString().trim();
    const customerId = formData.get("customer")?.toString().trim();

    if (!title || !description || !customerId) {
      return;
    }

    let success = false;

    try {
      await prisma.ticket.create({
        data: {
          title,
          description,
          status: "ABERTO",
          customer: { connect: { id: customerId } },
          user: { connect: { id: session.user.id } },
        }
      });

      success = true;
    } catch (err) {
      console.error("Erro ao abrir o chamado: ", err);

      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        switch (err.code) {
          case "P2025":
            throw new Error("Cliente não encontrado.");
          default:
            throw new Error("Erro ao realizar operação no banco de dados.");
        }
      } else {
        throw new Error("Ocorreu um erro inesperado ao abrir o chamado.");
      }
    }

    if (success) {
      redirect("/dashboard");
    }
  };

  return (
    <Container>
      <main className="mt-9 mb-2">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-white px-4 py-1 rounded bg-gray-900"
          >
            Voltar
          </Link>

          <h1 className="text-3xl font-bold">
            Novo chamado
          </h1>
        </div>

        <form action={handleRegisterTicket} className="flex flex-col mt-5">
          <div>
            <label className="mb-1 font-medium text-lg">
              Título do chamado*
            </label>

            <input
              name="title"
              type="text"
              placeholder="Digite o título do chamado"
              required
              maxLength={100}
              className="w-full border rounded-md px-2 mb-2 h-11 focus:border-2"
            />
          </div>

          <div>
            <label className="mb-1 font-medium text-lg">
              Descrição do problema*
            </label>

            <textarea
              name="description"
              placeholder="Descreva o problema..."
              required
              maxLength={4000}
              className="w-full border rounded-md px-2 py-1 mb-2 h-24
                resize-none focus:border-2"
            />
          </div>

          <div>
            <label className="mb-1 font-medium text-lg">
              Cliente*
            </label>

            {customers.length > 0 ? (
              <select
                name="customer"
                required
                className="w-full border rounded-md px-2 mb-2 h-11 resize-none
                  bg-white focus:border-2"
              >
                <option value="">Selecione o cliente</option>

                {customers.map((customer) => (
                  <option
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.name}
                  </option>
                ))}
              </select>
            ) : (
              <div className="flex gap-2 mb-2">
                <p>Você ainda não cadastrou nenhum cliente!</p>

                <Link href="/dashboard/customers/new-customer">
                  <span className="text-blue-500 font-medium">
                    Cadastrar cliente.
                  </span>
                </Link>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={customers.length === 0}
            className="bg-blue-500 my-4 px-2 h-11 rounded text-white
              font-bold hover:bg-blue-700 duration-300 cursor-pointer
              disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            Cadastrar
          </button>
        </form>
      </main>
    </Container>
  )
}