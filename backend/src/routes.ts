import { Router, Request, Response } from 'express';

//controler
import { ListCategoryController } from './controllers/category/ListCategoryController';
import { CreateUserController } from './controllers/user/CreateUserController';
import { DetailUserController } from './controllers/user/DeitailUserController';
import { AuthUserController } from './controllers/user/AuthUserController'
import { CreateCategoryController } from './controllers/category/CreateCategoryController';
//,middlewares
import { isAdmin } from './middlewares/isAdmin';
import { validadeSchema } from "./middlewares/validadeSchema";
import { isAuthenticated } from './middlewares/isAuthenticated';
//schemas
import { createUserSchema, authUserSchema } from "./schemas/userSchema";
import { CreateCategorySchema } from './schemas/categorySchema';




const router = Router();

//rotas users
router.post("/users",
    validadeSchema(createUserSchema),
    new CreateUserController().handle
);

router.post("/session", 
    validadeSchema(authUserSchema), 
    new AuthUserController().handle
);

router.get("/me",
    isAuthenticated, 
    new DetailUserController().handle
);


//rotas Category
router.post("/category",
    isAuthenticated,
    isAdmin, 
    validadeSchema(CreateCategorySchema),
    new CreateCategoryController().handle
);

router.get("/category", 
    isAuthenticated, 
    new ListCategoryController().handle
);

export { router }       