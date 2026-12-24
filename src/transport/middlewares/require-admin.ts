import type { RequestHandler } from "express";
import type { UserRepository } from "../../domain/user/repository";
import { ForbiddenError, UnauthorizedError } from "../../shared/errors";

export function createRequireAdmin(repository: UserRepository): RequestHandler{
    return async(req, res, next) => {
        const userId = res.locals.userId;
        if(userId === undefined){
            throw new UnauthorizedError()
        }
        const user = await repository.getById(userId)
        if(!user) throw new UnauthorizedError()
        
        if(user.role !== "ADMIN"){
            throw new ForbiddenError()
        }
        next()
    }
}