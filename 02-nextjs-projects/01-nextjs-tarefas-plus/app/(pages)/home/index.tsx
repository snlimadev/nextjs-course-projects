import Image from "next/image";

import {
  query,
  collection,
  where,
  getCountFromServer
} from "firebase/firestore";

import { db } from "@/app/services/firebase";
import heroImg from "@/public/assets/hero.png";

export const revalidate = 60;

export default async function HomePage() {
  let taskCount = "?";
  let commentCount = "?";

  try {
    const queryTarefasPublicas = query(
      collection(db, "tarefas"),
      where("isPublic", "==", true)
    );

    const [tarefasSnapshot, commentsSnapshot] = await Promise.all([
      getCountFromServer(queryTarefasPublicas),
      getCountFromServer(collection(db, "comments"))
    ]);

    taskCount = `+${tarefasSnapshot.data().count}`;
    commentCount = `+${commentsSnapshot.data().count}`;
  } catch (err) {
    console.error(err);
  }

  return (
    <div className="h-full flex flex-col justify-center items-center p-2.5">
      <div className="max-w-[480px]">
        <Image
          src={heroImg}
          alt="Logo Tarefas+"
          preload
        />

        <h1 className="font-bold text-2xl text-center mt-7 leading-normal">
          Sistema feito para você organizar seus estudos e tarefas
        </h1>

        <div
          className="flex flex-col md:flex-row justify-between text-center mt-7
            text-[var(--background)]"
        >
          <section
            className="bg-gray-50 py-3 px-11 rounded-sm hover:scale-110
              transition-transform duration-500"
          >
            <span>{taskCount} posts públicos</span>
          </section>

          <section
            className="bg-gray-50 py-3 px-11 rounded-sm hover:scale-110
              transition-transform duration-500 mt-4 md:mt-0"
          >
            <span>{commentCount} comentários</span>
          </section>
        </div>
      </div>
    </div>
  );
}