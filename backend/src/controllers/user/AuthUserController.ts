import { Request, Response } from 'express'
import { AuthUserServices } from '../../services/user/AuthUserServices'

export class AuthUserController{
    async handle(req: Request, res: Response){
        const { email, password } = req.body;

        const authService = new AuthUserServices();

        const session = await authService.execute({email, password})

        res.json(session);

    }
}