
import { compare } from "bcryptjs";
import { sign } from 'jsonwebtoken'

import prismaClient from "../../prisma/index";

interface AuthUserServicesProps {
    email: string,
    password: string,
}

export class AuthUserServices{
    async execute({ email, password}: AuthUserServicesProps){

        //conferindo se o usuario existe
        const userExist = await prismaClient.user.findFirst({
            where: {
                email: email,
            },
        });

        if(!userExist){
            throw new Error("Email/Senha é obrigatorio, por favor digite um valido")
        }

        //conferindo se a senha é a mesma
        const userPassword = await compare(password, userExist.password)
      
        if(!userPassword){
            throw new Error("Email/Senha é obrigatorio, por favor digite um valido")
        }

        //gerando o jsonwebtoken

        const token = sign({
            name: userExist.name,
            email: userExist.email,
        }, process.env.JWT_SECRET as string,{
            subject: userExist.id,
            expiresIn: "30d",
        });

        return {
            id: userExist.id,
            name: userExist.name,
            email: userExist.email,
            role: userExist.role,
            token: token,
        };


    }
}