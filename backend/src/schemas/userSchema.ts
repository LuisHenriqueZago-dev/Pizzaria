import { z } from 'zod';

export const createUserSchema = z.object({
    body: z.object({
        name: z.string()
            .min(3, {message: 'O nome precisa de no minimo 3 letras'}),
            
        email: z.email({message: 'Precisa ser um email valido!'}),

        password: z.string({message: 'É obrigatorio preencher este campo'})
            .min(6, {message: "Seu password precisa ter no minimo 6 digitos" })
    })
})

export const authUserSchema = z.object({
    body: z.object({
        email: z.email({message: 'Precisa ser um email valido!'}),
        password: z.string({message: 'É obrigatorio preencher este campo'})
        .min(1, {message: "É obrigatorio preencher este campo" })

    })
})