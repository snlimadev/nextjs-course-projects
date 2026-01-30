"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiLoader } from "react-icons/fi";
import { AxiosError } from "axios";
import { api } from "@/app/lib/api";
import { Input } from "@/app/components/Input";

const schema = z.object({
  title: z.string().min(1, "O título do chamado é obrigatório."),
  description: z.string().min(1, "A descrição do chamado é obrigatória."),
});

type FormData = z.infer<typeof schema>;

export function FormTicket({ customerId }: { customerId: string }) {
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const handleRegisterTicket = async (data: FormData) => {
    let success = false;

    try {
      setIsLoading(true);

      await api.post("/api/tickets", {
        title: data.title,
        description: data.description,
        customerId,
      });

      success = true;

      setValue("title", "");
      setValue("description", "");
    } catch (err) {
      console.error("Erro ao abrir o chamado: ", err);

      if (err instanceof AxiosError && err.response?.data?.error) {
        alert("Erro ao abrir o chamado:\n" + err.response.data.error);
      } else {
        alert("Erro inesperado ao abrir o chamado.");
      }
    } finally {
      setIsLoading(false);
    }

    if (success) {
      setTimeout(() => {
        alert("Chamado aberto com sucesso!");
      }, 100);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleRegisterTicket)}
      className="bg-slate-200 mt-6 px-4 py-6 rounded-md border flex flex-col"
    >
      <Input
        label="Título do chamado*"
        name="title"
        type="text"
        placeholder="Digite o título do chamado"
        maxLength={100}
        register={register}
        error={errors.title}
      />

      <div className="mt-3">
        <label className="mb-1 font-medium text-lg">
          Descrição do problema*
        </label>

        <textarea
          id="description"
          placeholder="Descreva seu problema..."
          maxLength={4000}
          {...register("description")}
          className="w-full border rounded-md px-2 py-1 h-24 resize-none
            bg-white focus:border-2"
        />

        {errors.description?.message && (
          <p className="text-red-500 my-1">
            {errors.description.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="bg-blue-500 mt-4 px-2 h-11 rounded text-white font-bold
          flex justify-center items-center hover:bg-blue-700 duration-300
          cursor-pointer disabled:cursor-not-allowed disabled:bg-blue-300"
      >
        {isLoading
          ? <FiLoader size={26} className="animate-spin" />
          : <span>Cadastrar</span>}
      </button>
    </form>
  );
}