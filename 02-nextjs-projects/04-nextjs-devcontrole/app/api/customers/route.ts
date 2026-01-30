import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { customerSchema } from "@/app/lib/zod";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email")?.toString().trim();

    if (!email) {
      return NextResponse.json(
        { error: "É obrigatório informar o email." },
        { status: 400 }
      );
    }

    const customers = await prisma.customer.findMany({
      where: {
        email,
      },
      include: {
        user: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(customers, { status: 200 });
  } catch (err) {
    console.error("Erro ao buscar clientes: ", err);

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      switch (err.code) {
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

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Não autorizado." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = customerSchema.safeParse(body);

    if (!parsed.success) {
      const errorMessage = parsed.error.issues
        .map((issue) => issue.message)
        .join("\n");

      return NextResponse.json(
        { error: errorMessage },
        { status: 400 }
      );
    }

    const { name, email, phone, address } = parsed.data;

    const newCustomer = await prisma.customer.create({
      data: {
        name,
        phone,
        email,
        address: address || null,
        user: { connect: { id: session.user.id } },
      }
    });

    return NextResponse.json(newCustomer, { status: 201 });
  } catch (err) {
    console.error("Erro ao cadastrar cliente: ", err);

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
            { error: "Usuário não encontrado." },
            { status: 404 }
          );
        case "P2002":
          return NextResponse.json(
            { error: "O email digitado já está em uso." },
            { status: 409 }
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