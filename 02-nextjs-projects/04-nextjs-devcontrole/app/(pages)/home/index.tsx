import Link from "next/link";
import Image from "next/image";
import heroImg from "@/public/assets/hero.svg";

export default function Home() {
  return (
    <main
      className="flex items-center flex-col justify-center py-5
        min-h-[calc(100vh-80px)]"
    >
      <h2 className="font-medium text-2xl mb-2">
        Gerencie sua empresa
      </h2>

      <h1 className="font-bold text-3xl mb-8 text-blue-600 md:text-4xl">
        Atendimentos, Clientes
      </h1>

      <Image
        src={heroImg}
        alt="Imagem hero do dev controle"
        width={600}
        className="max-w-sm md:max-w-xl mb-8"
      />

      <Link
        href="/public/new-ticket"
        className="bg-blue-500 px-4 py-1 rounded text-white"
      >
        Abrir chamado
      </Link>
    </main>
  );
}