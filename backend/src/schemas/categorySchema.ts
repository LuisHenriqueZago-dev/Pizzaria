import {z} from "zod";

export const CreateCategorySchema = z.object({
    body: z.object({
        name: z.string({message: "categoria precisa ser um texto"})
        .min(2, {message: "A categoria precisa ter no minimo 2 caracteres"})
    })
})