import { Request, Response } from "express";

import { CreateCategoryService } from "../../services/category/CreateCatagoryService";

export class CreateCategoryController{
    async handle(req: Request, res: Response) {
        const { name } = req.body;

        const createCategoryService = new CreateCategoryService();

        const category = await createCategoryService.execute({name: name})

        res.status(201).json( category )
    }
}