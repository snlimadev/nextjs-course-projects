"use client";

import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ChangeEvent, FormEvent, useEffect, useState, useRef } from "react";
import { FaTrash } from "react-icons/fa";
import { CgSpinner, CgLock } from "react-icons/cg";

import {
  addDoc,
  collection,
  query,
  orderBy,
  where,
  onSnapshot,
  doc,
  getDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp
} from "firebase/firestore";

import { db } from "@/app/services/firebase";
import Textarea from "@/app/components/Textarea";

interface TaskProps {
  id: string;
  tarefa: string;
  created: Timestamp;
  user: string;
  isPublic: boolean;
}

interface CommentProps {
  id: string;
  comment: string;
  created: Timestamp;
  user: string;
  name: string;
  taskId: string;
}

export default function Task() {
  const [task, setTask] = useState<TaskProps>();
  const [input, setInput] = useState("");
  const [comments, setComments] = useState<CommentProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const params = useParams();
  const taskIdRef = useRef(params.id as string);
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    async function loadTarefa() {
      try {
        const docRef = doc(db, "tarefas", taskIdRef.current);

        const snapshot = await getDoc(docRef);

        if (!snapshot.data() || !snapshot.data()?.isPublic) {
          alert("Erro ao obter os dados da tarefa.");
          router.push("/");
        } else {
          setTask({ id: docRef.id, ...snapshot.data() } as TaskProps);
        }
      } catch (err) {
        console.error(err);
        alert("Erro ao obter os dados da tarefa.");
        router.push("/");
      }
    }

    loadTarefa();
  }, [router]);

  useEffect(() => {
    const commentsRef = collection(db, "comments");

    const q = query(
      commentsRef,
      orderBy("created", "desc"),
      where("taskId", "==", taskIdRef.current)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista: CommentProps[] = [];

      snapshot.forEach((doc) => {
        lista.push({
          id: doc.id,
          comment: doc.data().comment,
          created: doc.data().created,
          user: doc.data().user,
          name: doc.data().name,
          taskId: doc.data().taskId
        });
      });

      setComments(lista);
      setIsLoading(false);
    }, (err) => {
      console.error(err);
      alert("Erro ao obter os comentários da tarefa.");
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAddComment = async (e: FormEvent) => {
    e.preventDefault();

    if (!input.trim() || !session?.user?.email || !session?.user?.name) {
      return;
    }

    try {
      await addDoc(collection(db, "comments"), {
        comment: input.trim(),
        created: serverTimestamp(),
        user: session?.user?.email,
        name: session?.user?.name,
        taskId: task?.id
      });

      setInput("");
    } catch (err) {
      console.error(err);
      alert("Erro ao registrar o comentário.");
    }
  };

  const handleDeleteComment = async (id: string) => {
    try {
      const docRef = doc(db, "comments", id);
      await deleteDoc(docRef);
    } catch (err) {
      console.error(err);
      alert("Erro ao excluir a comentário.");
    }
  };

  return (
    <div className="h-full flex flex-col items-center">
      <div className="max-w-[1024px] w-full py-8 px-4">
        <h1 className="text-3xl font-bold mb-4">Tarefa</h1>

        <article
          className="flex items-center border border-gray-400 leading-6 rounded"
        >
          <p className="w-full whitespace-pre-wrap wrap-anywhere p-4">
            {task?.tarefa || (
              <span className="flex justify-center">
                <CgSpinner size={24} className="animate-spin" />
              </span>
            )}
          </p>
        </article>

        <section className="mt-4">
          <h2 className="text-2xl font-bold pt-4 pb-3">Deixar comentário</h2>

          <form onSubmit={handleAddComment}>
            <Textarea
              placeholder="Digite seu comentário..."
              maxLength={4000}
              value={input}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                setInput(e.target.value)
              }
              disabled={status === "loading" || !session?.user}
              required
            />

            <button
              type="submit"
              disabled={!input.trim() || status === "loading" || !session?.user}
              className="w-full bg-blue-500 text-[#ffffff] text-lg py-3 rounded
                cursor-pointer hover:bg-blue-700 transition-colors duration-500
                disabled:cursor-not-allowed disabled:opacity-50 mt-1"
            >
              {session?.user ? (
                <span>Enviar comentário</span>
              ) : (
                <span className="flex justify-center items-center">
                  {status === "loading"
                    ? <CgSpinner size={28} className="animate-spin" />
                    : <><CgLock className="mr-1" /> Faça login para comentar</>}
                </span>
              )}
            </button>
          </form>
        </section>

        <div className="w-full flex flex-col items-center mt-4">
          <section className="max-w-[1024px] w-full">
            <h2 className="text-2xl font-bold py-4">Todos os comentários</h2>

            {comments.map((item) => (
              <article
                key={item.id}
                className="mb-4 leading-relaxed flex flex-col items-start border
                  border-gray-400 rounded p-3.5"
              >
                <div className="w-full flex justify-between items-center">
                  <span>
                    <label className="bg-[#cccccc] text-[#000000] px-1 rounded">
                      {item.name}
                    </label>

                    <p className="whitespace-pre-wrap wrap-anywhere pt-3">
                      {item.comment}
                    </p>
                  </span>

                  {(item.user === session?.user?.email
                    || (task && task.user === session?.user?.email)) && (
                      <button
                        onClick={() => handleDeleteComment(item.id)}
                        className="bg-transparent border-0 mx-2 cursor-pointer"
                      >
                        <FaTrash
                          size={24}
                          color="var(--color-red-600)"
                        />
                      </button>
                    )}
                </div>
              </article>
            ))}

            {comments.length === 0 && (
              <div className="flex items-center">
                {isLoading ? (
                  <span className="w-full flex justify-center">
                    <CgSpinner size={30} className="animate-spin" />
                  </span>
                ) : (
                  <p>Seja o primeiro a comentar nesta tarefa!</p>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}