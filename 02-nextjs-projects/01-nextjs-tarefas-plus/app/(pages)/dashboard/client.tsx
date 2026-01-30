"use client";

import { DefaultSession } from "next-auth";
import Link from "next/link";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { FiShare2 } from "react-icons/fi";
import { FaTrash } from "react-icons/fa";
import { CgSpinner } from "react-icons/cg";

import {
  addDoc,
  collection,
  query,
  orderBy,
  where,
  onSnapshot,
  doc,
  getDocs,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  Timestamp
} from "firebase/firestore";

import { db } from "@/app/services/firebase";
import Textarea from "@/app/components/Textarea";

interface DashboardProps {
  user: DefaultSession["user"];
}

interface TaskProps {
  id: string;
  tarefa: string;
  created: Timestamp;
  user: string;
  isPublic: boolean;
}

export default function Dashboard({ user }: DashboardProps) {
  const [input, setInput] = useState("");
  const [isPublicTask, setIsPublicTask] = useState(false);
  const [tasks, setTasks] = useState<TaskProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const tarefasRef = collection(db, "tarefas");

    const q = query(
      tarefasRef,
      orderBy("created", "desc"),
      where("user", "==", user?.email)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista: TaskProps[] = [];

      snapshot.forEach((doc) => {
        lista.push({
          id: doc.id,
          tarefa: doc.data().tarefa,
          created: doc.data().created,
          user: doc.data().user,
          isPublic: doc.data().isPublic
        });
      });

      setTasks(lista);
      setIsLoading(false);
    }, (err) => {
      console.error(err);
      alert("Erro ao obter os dados das tarefas.");
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user?.email]);

  const handleRegisterTask = async (e: FormEvent) => {
    e.preventDefault();
    const newTask = input.trim();

    if (!newTask) return;

    if (tasks.some((t) => t.tarefa.toUpperCase() === newTask.toUpperCase())) {
      alert("Tarefa já registrada!");
      return;
    }

    try {
      await addDoc(collection(db, "tarefas"), {
        tarefa: newTask,
        created: serverTimestamp(),
        user: user?.email,
        isPublic: isPublicTask
      });

      setInput("");
      setIsPublicTask(false);
    } catch (err) {
      console.error(err);
      alert("Erro ao registrar a tarefa.");
    }
  };

  const handleShare = (id: string) => {
    if (navigator.share) {
      navigator.share({ url: `${window.location.origin}/task/${id}` })
        .then(() => console.log("Compartilhado com sucesso"))
        .catch((err) => console.error("Erro ao compartilhar: ", err));
    } else {
      alert("A ação de compartilhar não está disponível neste navegador.");
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      // Deletar comentários da tarefa por lote
      const commentsRef = collection(db, "comments");
      const q = query(commentsRef, where("taskId", "==", id));
      const snapshot = await getDocs(q);

      if (snapshot.docs.length > 0) {
        const batchSize = 500;
        const batchPromises: Promise<void>[] = [];

        for (let i = 0; i < snapshot.docs.length; i += batchSize) {
          const batch = writeBatch(db);
          const chunk = snapshot.docs.slice(i, i + batchSize);

          chunk.forEach((doc) => batch.delete(doc.ref));
          batchPromises.push(batch.commit());
        }

        await Promise.all(batchPromises);
      }

      // Deletar tarefa
      const taskRef = doc(db, "tarefas", id);
      await deleteDoc(taskRef);
    } catch (err) {
      console.error(err);
      alert("Erro ao excluir a tarefa.");
    }
  };

  return (
    <div className="h-full flex flex-col justify-center items-center">
      <section className="max-w-[1024px] w-full py-8 px-4">
        <h1 className="text-2xl font-bold mb-4">Qual sua tarefa?</h1>

        <form onSubmit={handleRegisterTask}>
          <Textarea
            placeholder="Digite qual sua tarefa..."
            maxLength={4000}
            value={input}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
              setInput(e.target.value)
            }
            required
          />

          <div className="my-4">
            <input
              type="checkbox"
              checked={isPublicTask}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setIsPublicTask(e.target.checked)
              }
              className="w-4 h-4"
            />

            <label className="pl-2 text-white">Deixar tarefa pública?</label>
          </div>

          <button
            type="submit"
            disabled={!input.trim()}
            className="w-full bg-blue-500 text-[#ffffff] text-lg py-3 rounded
              cursor-pointer hover:bg-blue-700 transition-colors duration-500
              disabled:cursor-not-allowed disabled:opacity-50"
          >
            Registrar
          </button>
        </form>
      </section>

      <div
        className="flex-1 w-full flex flex-col items-center
          bg-[var(--foreground)] text-[var(--background)]"
      >
        <section className="max-w-[1024px] w-full py-8 px-4">
          <h1 className="text-3xl font-bold mb-4 text-center">
            Minhas tarefas
          </h1>

          {tasks.map((item) => (
            <article
              key={item.id}
              className="mb-4 leading-relaxed flex flex-col items-start border
                border-gray-400 rounded p-3.5"
            >
              {item.isPublic && (
                <div className="flex justify-center items-center mb-2">
                  <label
                    className="bg-[var(--color-blue-500)] py-px px-1
                      text-[#ffffff] rounded text-xs"
                  >
                    PÚBLICO
                  </label>

                  <button
                    className="bg-transparent border-0 mx-2 cursor-pointer"
                  >
                    <FiShare2
                      size={22}
                      color="var(--color-blue-500)"
                      onClick={() => handleShare(item.id)}
                    />
                  </button>
                </div>
              )}

              <div className="w-full flex justify-between items-center">
                {item.isPublic ? (
                  <Link
                    href={`/task/${item.id}`}
                    className="text-[var(--color-blue-500)]"
                  >
                    <p className="whitespace-pre-wrap wrap-anywhere">
                      {item.tarefa}
                    </p>
                  </Link>
                ) : (
                  <p className="whitespace-pre-wrap wrap-anywhere">
                    {item.tarefa}
                  </p>
                )}

                <button
                  onClick={() => handleDeleteTask(item.id)}
                  className="bg-transparent border-0 mx-2 cursor-pointer"
                >
                  <FaTrash
                    size={24}
                    color="var(--color-red-600)"
                  />
                </button>
              </div>
            </article>
          ))}

          {tasks.length === 0 && (
            <div className="flex justify-center items-center p-3.5">
              {isLoading
                ? <CgSpinner size={30} className="animate-spin" />
                : <p>Você ainda não registrou nenhuma tarefa.</p>}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}