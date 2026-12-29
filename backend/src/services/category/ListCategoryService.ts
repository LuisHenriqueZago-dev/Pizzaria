import prismaClient from "../../prisma/index";



export class ListCategoyService {
    async execute() {
        try{
            const category = await prismaClient.category.findMany({
                select: {
                    id: true,
                    name:true,
                    createdAt:true,
                },
                orderBy:{
                    createdAt: "desc",
                },
            });

            return category;
        }catch(err){
            throw new Error("Erro inesperado ao buscar categoria")
        }
    }
}