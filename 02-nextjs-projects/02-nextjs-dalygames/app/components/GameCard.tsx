import Link from "next/link";
import Image from "next/image";
import { BiRightArrowCircle } from "react-icons/bi";
import { GameProps } from "../utils/types/game";

export function GameCard({ data }: { data: GameProps }) {
  return (
    <Link href={`/game/${data.id}`}>
      <section className="w-full bg-slate-200 rounded-lg p-4 mb-5">
        <div className="w-full h-56 relative">
          <Image
            src={data.image_url}
            alt={data.title}
            preload
            quality={100}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover rounded-lg hover:scale-105 transition-all
              duration-300"
          />
        </div>

        <div className="flex justify-between items-center mt-4">
          <p className="text-sm font-bold px-2 text-black truncate">
            {data.title}
          </p>

          <BiRightArrowCircle size={24} color="#000" />
        </div>
      </section>
    </Link>
  );
}