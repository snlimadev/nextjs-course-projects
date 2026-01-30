import { Metadata } from "next";
import Task from "./client";

export const metadata: Metadata = {
  title: "Tarefas+ | Detalhes da tarefa",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TaskPage() {
  return (
    <Task />
  );
}