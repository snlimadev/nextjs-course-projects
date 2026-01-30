import { Metadata } from "next";
import Image from "next/image";
import { FaShareAlt } from "react-icons/fa";
import { Container } from "@/app/components";
import { FavoriteCard } from "./components/FavoriteCard";
import userImg from "@/public/user.png";

export const metadata: Metadata = {
  title: "Meu perfil | Daly Games - Sua plataforma de jogos!",
};

export default function DummyProfile() {
  return (
    <main className="w-full text-black">
      <Container>
        <section
          className="mt-8 mb-6 flex flex-col sm:flex-row justify-between
            items-center gap-3 relative"
        >
          <div
            className="w-full flex flex-col sm:flex-row justify-center
              sm:justify-normal items-center gap-4"
          >
            <Image
              src={userImg}
              alt="Imagem do perfil do usuário"
              preload
              quality={100}
              className="w-56 h-56 rounded-full object-cover"
            />

            <h1 className="font-bold text-2xl">
              Meu Perfil
            </h1>
          </div>

          <div className="flex gap-3 sm:absolute top-0 right-0">
            <button className="bg-gray-700 px-4 py-3 rounded-lg text-white">
              Configurações
            </button>

            <button className="bg-gray-700 px-4 py-3 rounded-lg">
              <FaShareAlt size={24} color="#FFF" />
            </button>
          </div>
        </section>

        <section className="flex flex-col md:flex-row flex-wrap gap-5">
          <div className="grow">
            <FavoriteCard />
          </div>

          <div className="grow">
            <FavoriteCard />
          </div>

          <div className="grow">
            <FavoriteCard />
          </div>
        </section>
      </Container>
    </main>
  );
}