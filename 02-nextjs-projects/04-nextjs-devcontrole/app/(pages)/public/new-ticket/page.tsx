"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiSearch, FiX, FiLoader } from "react-icons/fi";
import { AxiosError } from "axios";
import { api } from "@/app/lib/api";
import { Input } from "@/app/components/Input";
import { FormTicket } from "../components/NewTicketForm";

const schema = z.object({
  email: z.email("Digite um email valido.").min(1, "O email é obrigatório."),
});

type FormData = z.infer<typeof schema>;

interface CustomerDataInfo {
  id: string;
  name: string;
  user: {
    name: string;
  };
}

export default function NewTicket() {
  const [isLoading, setIsLoading] = useState(false);
  const [customers, setCustomers] = useState<CustomerDataInfo[]>([]);
  const [customerId, setCustomerId] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const handleClearCustomer = () => {
    setCustomers([]);
    setCustomerId("");
    setValue("email", "");
  };

  const handleSearchCustomer = async (data: FormData) => {
    try {
      setIsLoading(true);

      const response = await api.get("/api/customers", {
        params: {
          email: data.email,
        },
      });

      if (response.data.length === 0) {
        setError("email", {
          type: "custom",
          message: "Ops, nenhum cliente com o email informado foi encontrado!",
        });

        return;
      }

      const customerList = response.data.map((item: CustomerDataInfo) => ({
        id: item.id,
        name: item.name,
        user: item.user,
      })) as CustomerDataInfo[];

      setCustomers(customerList);
      setCustomerId(customerList[0].id);
    } catch (err) {
      console.error("Erro ao pesquisar cliente: ", err);

      if (err instanceof AxiosError && err.response?.data?.error) {
        alert("Erro ao pesquisar cliente:\n" + err.response.data.error);
      } else {
        alert("Erro inesperado ao pesquisar cliente.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-2">
      <h1 className="font-bold text-3xl text-center mt-9 sm:mt-24">
        Abrir chamado
      </h1>

      <main className="flex flex-col mt-4 mb-5">
        {customers.length === 0 ? (
          <form
            onSubmit={handleSubmit(handleSearchCustomer)}
            className="bg-slate-200 px-4 py-6 rounded-md border"
          >
            <div className="flex flex-col">
              <Input
                label=""
                name="email"
                type="email"
                placeholder="Digite o email"
                maxLength={255}
                register={register}
                error={errors.email}
              />

              <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-500 mt-4 px-2 h-11 rounded text-white
                  font-bold flex justify-center items-center hover:bg-blue-700
                  duration-300 cursor-pointer disabled:cursor-not-allowed
                  disabled:bg-blue-300"
              >
                {isLoading ? (
                  <FiLoader size={26} className="animate-spin" />
                ) : (
                  <span className="flex gap-3">
                    <FiSearch size={24} color="#FFF" /> Procurar cliente
                  </span>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-slate-200 py-3 px-4 rounded-md border">
            <div className="flex justify-end">
              <button onClick={handleClearCustomer}>
                <FiX size={30} color="#ff2929" className="cursor-pointer" />
              </button>
            </div>

            <div>
              <strong className="text-lg">
                Cliente selecionado:
              </strong>

              <select
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                className="w-full border rounded-md px-2 mb-2 h-11 resize-none
                  bg-white mt-1 focus:border-2 whitespace-normal wrap-anywhere"
              >
                {customers.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {`${item.name} (prestador de serviços: ${item.user.name})`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {customerId && (
          <FormTicket customerId={customerId} />
        )}
      </main>
    </div>
  );
}