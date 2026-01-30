"use client";

import { useRouter } from "next/navigation";
import { useState, useContext } from "react";
import { FiLoader, FiCheckSquare, FiMaximize2 } from "react-icons/fi";
import { AxiosError } from "axios";
import { api } from "@/app/lib/api";
import { TicketModalContext } from "@/app/providers/TicketModalProvider";
import { TicketProps } from "@/app/types/ticket.type";

export function TicketItem({ ticket }: { ticket: TicketProps }) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const { handleModalVisible, setTicketDetails } = useContext(
    TicketModalContext
  );

  const handleCloseTicket = async (id: string) => {
    if (!confirm("Deseja realmente fechar este chamado?")) {
      return;
    }

    try {
      setIsLoading(true);

      await api.patch(`/api/tickets/${id}`, {
        status: "FECHADO",
      });
    } catch (err) {
      console.error("Erro ao fechar chamado: ", err);

      if (err instanceof AxiosError && err.response?.data?.error) {
        alert("Erro ao fechar chamado:\n" + err.response.data.error);
      } else {
        alert("Erro inesperado ao fechar chamado.");
      }
    } finally {
      setIsLoading(false);
      router.refresh();
    }
  };

  const handleOpenModal = () => {
    handleModalVisible();
    setTicketDetails(ticket);
  };

  return (
    <>
      <tr
        className="border-b-2 border-b-slate-200 h-16 last:border-b-0
          bg-slate-100 hover:bg-gray-200 duration-300"
      >
        <td className="text-left pl-1">
          {ticket.customer.name}
        </td>

        <td className="text-left hidden sm:table-cell">
          <div className="flex gap-2">
            <span>
              {ticket.createdAt.toLocaleDateString()}
            </span>

            <span>
              {ticket.createdAt.toLocaleTimeString()}
            </span>
          </div>
        </td>

        <td className="text-left">
          <span className="bg-green-500 px-2 py-1 rounded">
            {ticket.status}
          </span>
        </td>

        <td className="text-right pr-1">
          <button
            title="Fechar chamado"
            onClick={() => handleCloseTicket(ticket.id)}
            disabled={isLoading}
            className="mr-3 cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading
              ? <FiLoader size={24} color="#4b5563" className="animate-spin" />
              : <FiCheckSquare size={24} color="#15803D" />}
          </button>

          <button
            title="Ver detalhes"
            onClick={handleOpenModal}
            className="cursor-pointer"
          >
            <FiMaximize2 size={24} color="#3b82f6" />
          </button>
        </td>
      </tr>
    </>
  );
}