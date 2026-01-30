import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().trim().min(1, "O campo nome é obrigatório."),
  email: z.email("Digite um email valido.").min(1, "O email é obrigatório."),
  phone: z.string().refine((value) => {
    return /^(?:\(\d{2}\)\s?)?\d{9}$/.test(value) ||
      /^\d{2}\s\d{9}$/.test(value) ||
      /^\d{11}$/.test(value);
  }, {
    message: "O telefone deve estar no formato (DD) 999999999.",
  }),
  address: z.string().optional(),
});

export type CustomerSchemaType = z.infer<typeof customerSchema>;