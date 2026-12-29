import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";


interface payLoad{
    sub: string
}


export function isAuthenticated(req:Request, res:Response, next: NextFunction) {

    const authToken = req.headers.authorization;

    if(!authToken)
    {
        res.status(401).json({
            error: "token nao fornecido"});
    }


    const [, token] = authToken!.split(" ")
    try{
        const { sub } = verify(token!,process.env.JWT_SECRET as string) as payLoad

        req.user_id = sub;

        next();

    }catch(err) {
        res.status(401).json({
            error:"Token invalido"
        });
    }

 
}