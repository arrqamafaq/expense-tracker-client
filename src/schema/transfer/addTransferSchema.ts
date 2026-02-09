import z from "zod";
import { positiveMoneySchema } from "../common/moneySchema";

export const AddTransferSchema = z
  .object({
    notes: z.string().trim().optional(),
    description: z.string().trim().nonempty("Description is required"),
    fromId: z.string().nonempty("Select a wallet"),
    toId: z.string().nonempty("Select a wallet"),
    amount: positiveMoneySchema,
  })
  .refine((data) => data.fromId !== data.toId, {
    message: "Can't transfer to the same wallet",
    path: ["toId"],
  });

// what the FORM provides - to be used in resolver
export type AddTransferFormInput = z.input<typeof AddTransferSchema>;

// what you get AFTER validation
export type AddTransferRequest = z.output<typeof AddTransferSchema>;
