import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";

interface PatchProps {
  title?: string;
  description?: string;
  status?: string;
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Não autorizado." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const req = await request.json();

    const data: PatchProps = {};
    const validKeys: (keyof PatchProps)[] = ["title", "description", "status"];

    Object.entries(req).forEach(([key, value]) => {
      if (validKeys.includes(key as keyof PatchProps)) {
        const trimmedValue = value?.toString().trim();

        if (trimmedValue) {
          data[key as keyof PatchProps] = trimmedValue;
        }
      }
    });

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { error: "É obrigatório informar title, description e/ou status." },
        { status: 400 }
      );
    }

    const updatedTicket = await prisma.ticket.update({
      data,
      where: {
        id,
        customer: {
          userId: session.user.id,
        },
      },
    });

    return NextResponse.json(updatedTicket, { status: 200 });
  } catch (err) {
    console.error("Erro ao atualizar chamado: ", err);

    if (err instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Requisição JSON inválida." },
        { status: 400 }
      );
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      switch (err.code) {
        case "P2025":
          return NextResponse.json(
            { error: "Chamado não encontrado." },
            { status: 404 }
          );
        default:
          return NextResponse.json(
            { error: "Erro ao realizar operação no banco de dados." },
            { status: 500 }
          );
      }
    }

    return NextResponse.json(
      { error: "Erro interno no servidor." },
      { status: 500 }
    );
  }
}