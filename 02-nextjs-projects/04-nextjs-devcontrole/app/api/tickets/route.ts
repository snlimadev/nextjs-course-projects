import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";

interface PostProps {
  title?: string;
  description?: string;
  customerId?: string;
}

export async function POST(request: Request) {
  try {
    const req = await request.json();

    const data: PostProps = {
      title: req.title?.toString().trim(),
      description: req.description?.toString().trim(),
      customerId: req.customerId?.toString().trim(),
    };

    const { title, description, customerId } = data;

    if (!title || !description || !customerId) {
      return NextResponse.json(
        { error: "É obrigatório informar title, description e customerId." },
        { status: 400 }
      );
    }

    const session = await getServerSession(authOptions);

    const newTicket = await prisma.ticket.create({
      data: {
        title,
        description,
        status: "ABERTO",
        customer: { connect: { id: customerId } },
        ...(session?.user.id && { user: { connect: { id: session.user.id } } }),
      }
    });

    return NextResponse.json(newTicket, { status: 201 });
  } catch (err) {
    console.error("Erro ao cadastrar chamado: ", err);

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
            { error: "Cliente não encontrado." },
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