import { Router, Request, Response } from 'express';

import { CreateUserController } from './controllers/user/CreateUserController';
import { validadeSchema } from "./middlewares/validadeSchema";
import { createUserSchema } from "./schemas/userSchema";

const router = Router();

router.post("/users",
    validadeSchema(createUserSchema),
    new CreateUserController().handle)
    

export { router }       