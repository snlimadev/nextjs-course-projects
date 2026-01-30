import { HTMLProps } from "react";

export default function Textarea({ ...rest }: HTMLProps<HTMLTextAreaElement>) {
  return (
    <textarea
      className="w-full resize-none h-40 outline-none p-2 border border-gray-400
        rounded bg-[#ffffff] text-[#000000] disabled:opacity-75"
      {...rest}
    />
  );
}