import prismaClient from "../../prisma/index";

interface CreateProductProps {
    name: string;
    price: number;
    banner: string;
    description: string;
}

class CreateProductService{
    async execute({name, price, banner, description}: CreateProductProps){

        const product = await prismaClient.product.create({
            data: {
                name: name,
                banner: banner,
                description: description,
                price: price,
                category_id: 
            },
            select: {
                name:true,
                banner:true,
                description:true,
                price:true,
                createdAt:true,
                updateAt:true,
            }
        })

        return product;
    }
}


export { CreateProductService}