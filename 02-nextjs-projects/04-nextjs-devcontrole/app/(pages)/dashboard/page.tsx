import { redirect } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";
import { TicketProps } from "@/app/types/ticket.type";
import { Container } from "@/app/components/Container";
import { RefreshButton } from "./components/RefreshButton";
import { TicketItem } from "./components/TicketItem";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/");
  }

  let tickets: TicketProps[] = [];

  try {
    tickets = await prisma.ticket.findMany({
      where: {
        customer: {
          userId: session.user.id,
        },
        status: "ABERTO",
      },
      include: {
        customer: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (err) {
    console.error("Erro ao listar os chamados: ", err);

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      switch (err.code) {
        default:
          throw new Error("Erro ao realizar operação no banco de dados.");
      }
    } else {
      throw new Error("Ocorreu um erro inesperado ao listar os chamados.");
    }
  }

  return (
    <Container>
      <main className="mt-9 mb-2">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            Chamados
          </h1>

          <div className="flex items-center gap-3">
            <RefreshButton />

            <Link
              href="/dashboard/new-ticket"
              className="bg-blue-500 px-4 py-1 rounded text-white"
            >
              Abrir chamado
            </Link>
          </div>
        </div>

        <table className="min-w-full mt-5">
          {tickets.length > 0 && (
            <thead>
              <tr>
                <th className="font-medium text-left pl-1">
                  CLIENTE
                </th>

                <th className="font-medium text-left hidden sm:block">
                  DATA CADASTRO
                </th>

                <th className="font-medium text-left">
                  STATUS
                </th>

                <th className="font-medium text-right pr-1">
                  #
                </th>
              </tr>
            </thead>
          )}

          <tbody>
            {tickets.map((ticket) => (
              <TicketItem
                key={ticket.id}
                ticket={ticket}
              />
            ))}
          </tbody>
        </table>

        {tickets.length === 0 && (
          <p className="flex justify-center px-2 mt-5">
            Não há nenhum chamado aberto!
          </p>
        )}
      </main>
    </Container>
  );
}