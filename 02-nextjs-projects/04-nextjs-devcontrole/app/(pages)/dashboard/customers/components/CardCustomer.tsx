"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiLoader } from "react-icons/fi";
import { AxiosError } from "axios";
import { api } from "@/app/lib/api";
import { CustomerProps } from "@/app/types/customer.type";

export function CardCustomer({ customer }: { customer: CustomerProps }) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleDeleteCustomer = async (id: string) => {
    if (!confirm("Deseja realmente excluir este cliente?")) {
      return;
    }

    try {
      setIsLoading(true);

      await api.delete(`/api/customers/${id}`);
    } catch (err) {
      console.error("Erro ao excluir cliente: ", err);

      if (err instanceof AxiosError && err.response?.data?.error) {
        alert("Erro ao excluir cliente:\n" + err.response.data.error);
      } else {
        alert("Erro inesperado ao excluir cliente.");
      }
    } finally {
      setIsLoading(false);
      router.refresh();
    }
  };

  return (
    <article
      className="flex flex-col bg-gray-100 border p-2 rounded-lg gap-2
        hover:scale-105 duration-300"
    >
      <h2>
        <strong>Nome:</strong> {customer.name}
      </h2>

      <p>
        <strong>Email:</strong> {customer.email}
      </p>

      <p>
        <strong>Telefone:</strong> {customer.phone}
      </p>

      <p>
        <strong>Endereço:</strong> {customer.address}
      </p>

      <button
        onClick={() => handleDeleteCustomer(customer.id)}
        disabled={isLoading}
        className="bg-red-500 px-4 rounded text-white mt-2 self-start
          flex justify-center items-center hover:bg-red-700 duration-300
          cursor-pointer disabled:cursor-not-allowed disabled:bg-red-300"
      >
        {isLoading
          ? <FiLoader size={26} className="animate-spin" />
          : <span>Excluir</span>}
      </button>
    </article>
  );
}