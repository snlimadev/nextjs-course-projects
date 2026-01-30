import { Container, SearchInput, GameCard } from "@/app/components";
import { GameProps } from "@/app/utils/types/game";

async function getGamesData(title: string): Promise<GameProps[]> {
  try {
    const url = `${process.env.API_BASE_URL}/next-api/?api=game&title=${title}`;
    const res = await fetch(url, { cache: "no-store" });

    return res.json();
  } catch {
    throw new Error("Failed to fetch games data.");
  }
}

interface SearchParams {
  params: {
    title: string;
  };
}

export default async function Search({ params }: SearchParams) {
  const { title } = await params;
  const games = await getGamesData(title);

  return (
    <main className="w-full text-black">
      <Container>
        <SearchInput />

        <h1 className="font-bold text-xl mt-8 mb-5">
          Veja o que encontramos no nosso banco de dados:
        </h1>

        <section
          className="grid gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {games?.map((item) => (
            <GameCard key={item.id} data={item} />
          ))}
        </section>

        {!games && (
          <p>Nenhum jogo encontrado.</p>
        )}
      </Container>
    </main>
  );
}