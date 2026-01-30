import Link from "next/link";
import Image from "next/image";
import { BsArrowRightSquare } from "react-icons/bs";
import { Container, SearchInput, GameCard } from "@/app/components";
import { GameProps } from "@/app/utils/types/game";

async function getDalyGame(): Promise<GameProps> {
  try {
    const url = `${process.env.API_BASE_URL}/next-api/?api=game_day`;
    const res = await fetch(url, { next: { revalidate: 320 } });

    if (!res.ok) {
      throw new Error("Failed to fetch game data.");
    }

    return res.json();
  } catch {
    throw new Error("Failed to fetch game data.");
  }
}

async function getGamesData(): Promise<GameProps[]> {
  try {
    const url = `${process.env.API_BASE_URL}/next-api/?api=games`;
    const res = await fetch(url, { next: { revalidate: 320 } });

    if (!res.ok) {
      throw new Error("Failed to fetch games data.");
    }

    return res.json();
  } catch {
    throw new Error("Failed to fetch games data.");
  }
}

export default async function Home() {
  const [dalyGame, games] = await Promise.all([
    getDalyGame(),
    getGamesData()
  ]);

  return (
    <main className="w-full">
      <Container>
        <h1 className="text-center font-bold text-xl mt-8 mb-5">
          Separamos um jogo exclusivo para você!
        </h1>

        <Link href={`/game/${dalyGame.id}`}>
          <section className="w-full bg-black rounded-lg">
            <div className="w-full h-96 relative">
              <div
                className="absolute z-20 bottom-0 p-3 flex items-center gap-2"
              >
                <p className="font-bold text-xl text-white">
                  {dalyGame.title}
                </p>

                <BsArrowRightSquare size={24} color="#FFF" />
              </div>

              <Image
                src={dalyGame.image_url}
                alt={dalyGame.title}
                preload
                quality={100}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover rounded-lg opacity-50 hover:opacity-100
                  transition-all duration-300"
              />
            </div>
          </section>
        </Link>

        <SearchInput />

        <h2 className="text-lg font-bold mt-8 mb-5">
          Jogos para conhecer
        </h2>

        <section
          className="grid gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {games.map((item) => (
            <GameCard key={item.id} data={item} />
          ))}
        </section>
      </Container>
    </main>
  );
}