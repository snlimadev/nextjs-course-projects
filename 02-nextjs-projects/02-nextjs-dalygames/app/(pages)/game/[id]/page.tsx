import { Metadata } from "next";
import { redirect } from "next/navigation";
import Image from "next/image";
import { Container, GameCard } from "@/app/components";
import { Labels } from "./components/Labels";
import { GameProps } from "@/app/utils/types/game";

async function getGameData(id: number): Promise<GameProps> {
  try {
    const url = `${process.env.API_BASE_URL}/next-api/?api=game&id=${id}`;
    const res = await fetch(url, { next: { revalidate: 60 } });

    if (!res.ok) {
      throw new Error("Failed to fetch game data.");
    }

    return res.json();
  } catch {
    throw new Error("Failed to fetch game data.");
  }
}

async function getRecommendedGame(): Promise<GameProps> {
  try {
    const url = `${process.env.API_BASE_URL}/next-api/?api=game_day`;
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      throw new Error("Failed to fetch recommended game data.");
    }

    return res.json();
  } catch {
    throw new Error("Failed to fetch recommended game data.");
  }
}

interface GameParams {
  params: {
    id: number;
  };
}

export async function generateMetadata({ params }: GameParams) {
  try {
    const { id } = await params;
    const data = await getGameData(id);

    const metadata: Metadata = {
      title: data.title,
      description: `${data.description.slice(0, 100)}...`,
      openGraph: {
        title: data.title,
        images: [data.image_url],
      },
      robots: {
        index: true,
        follow: true,
        nocache: true,
        googleBot: {
          index: true,
          follow: true,
          noimageindex: true,
        },
      },
    };

    return metadata;
  } catch {
    const metadata: Metadata = {
      title: "Daly Games - Descubra jogos incríveis para se divertir!",
    };

    return metadata;
  }
}

export default async function Game({ params }: GameParams) {
  const { id } = await params;

  const [game, recommended] = await Promise.all([
    getGameData(id),
    getRecommendedGame()
  ]);

  if (!game) {
    redirect("/");
  }

  return (
    <main className="w-full text-black">
      <Container>
        <div className="w-full h-96 relative bg-black rounded-lg mt-5">
          <Image
            src={game.image_url}
            alt={game.title}
            preload
            quality={100}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover rounded-lg opacity-75"
          />
        </div>

        <h1 className="font-bold text-xl my-4">
          {game.title}
        </h1>

        <p>{game.description}</p>

        <h2 className="font-bold text-lg mt-7 mb-2">
          Plataformas
        </h2>

        <Labels names={game.platforms} />

        <h2 className="font-bold text-lg mt-7 mb-2">
          Categorias
        </h2>

        <Labels names={game.categories} />

        <div className="flex items-center gap-2 mt-7">
          <h2 className="font-bold text-lg">Data de lançamento:</h2>
          <span>{game.release}</span>
        </div>

        <h2 className="font-bold text-lg mt-7 mb-2">
          Jogo recomendado:
        </h2>

        <GameCard data={recommended} />
      </Container>
    </main>
  );
}