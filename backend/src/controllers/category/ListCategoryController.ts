import { Request, Response } from 'express';

import { ListCategoyService } from '../../services/category/ListCategoryService';


export class ListCategoryController{
    async handle(req: Request, res: Response){


        const lcategory = new ListCategoyService();

        const listCategory = await lcategory.execute();

        res.status(200).json(listCategory)
    }
}