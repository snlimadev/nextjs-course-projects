"use client";

import {
  FieldValues,
  Path,
  UseFormRegister,
  RegisterOptions,
  FieldError,
} from "react-hook-form";

interface InputProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  type: string;
  placeholder: string;
  maxLength: number;
  register: UseFormRegister<T>;
  rules?: RegisterOptions<T, Path<T>>;
  error?: FieldError;
}

export function Input<T extends FieldValues>({
  label,
  name,
  type,
  placeholder,
  maxLength,
  register,
  rules,
  error,
}: InputProps<T>) {
  return (
    <>
      <label className="mb-1 text-lg font-medium">
        {label}
      </label>

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        maxLength={maxLength}
        {...register(name, rules)}
        className="w-full border rounded-md h-11 px-2 focus:border-2 bg-white"
      />

      {error && (
        <p className="text-red-500 my-1">
          {error.message}
        </p>
      )}
    </>
  );
}