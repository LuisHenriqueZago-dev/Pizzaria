import prismaClient from "../../prisma/index"
import { hash } from 'bcryptjs'

interface CreateUserProps {
    name: string;
    email: string;
    password: string;
}


class CreateUserService{
    async execute({name, email, password}: CreateUserProps){
        console.log(name, email, password);

        const userAlreadyExists = await prismaClient.user.findFirst({
            where: {
                email: email,
            },
        });

        if(userAlreadyExists){

            throw new Error("Usuario já existe!")
        }


        const passwordHash = await hash(password, 8);

        const user = await prismaClient.user.create({
            data: {
                name: name,
                email: email,
                password: passwordHash,
            },
            select:{
                password: false,
                name: true,
                email: true,
                id: true,
                role: true,
                createdAt: true,
                updateAt: true
            }
        })
        return user
    }
}

export { CreateUserService }