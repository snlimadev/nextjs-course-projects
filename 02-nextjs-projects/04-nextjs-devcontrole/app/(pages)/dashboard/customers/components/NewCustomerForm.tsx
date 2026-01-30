"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiLoader } from "react-icons/fi";
import { AxiosError } from "axios";
import { api } from "@/app/lib/api";
import { customerSchema, CustomerSchemaType } from "@/app/lib/zod";
import { Input } from "@/app/components/Input";

export function NewCustomerForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(customerSchema),
  });

  const handleRegisterCustomer = async (data: CustomerSchemaType) => {
    try {
      setIsLoading(true);

      await api.post("/api/customers", {
        name: data.name,
        phone: data.phone,
        email: data.email,
        address: data.address,
      });

      router.replace("/dashboard/customers");
    } catch (err) {
      console.error("Erro ao cadastrar cliente: ", err);

      if (err instanceof AxiosError && err.response?.data?.error) {
        alert("Erro ao cadastrar cliente:\n" + err.response.data.error);
      } else {
        alert("Erro inesperado ao cadastrar cliente.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleRegisterCustomer)}
      className="flex flex-col mt-5"
    >
      <Input
        label="Nome completo*"
        name="name"
        type="text"
        placeholder="Digite o nome completo"
        maxLength={100}
        register={register}
        error={errors.name}
      />

      <section className="flex gap-2 my-2 flex-col sm:flex-row">
        <div className="flex-1">
          <Input
            label="Telefone*"
            name="phone"
            type="text"
            placeholder="Exemplo: (DD) 999101900"
            maxLength={14}
            register={register}
            error={errors.phone}
          />
        </div>

        <div className="flex-1">
          <Input
            label="Email*"
            name="email"
            type="email"
            placeholder="Digite o email"
            maxLength={255}
            register={register}
            error={errors.email}
          />
        </div>
      </section>

      <Input
        label="Endereço completo"
        name="address"
        type="text"
        placeholder="Digite o endereço"
        maxLength={200}
        register={register}
        error={errors.address}
      />

      <button
        type="submit"
        disabled={isLoading}
        className="bg-blue-500 my-4 px-2 h-11 rounded text-white font-bold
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