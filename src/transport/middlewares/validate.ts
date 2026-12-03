import type { RequestHandler } from "express";
import type { ZodError, ZodType } from "zod";
import type { ValidationIssue } from "../dto/common";
import { ValidationError } from "../../shared/errors";

interface RequestSchemas{
    params?: ZodType,
    body?: ZodType,
    query?: ZodType,
}

function toIssues(error: ZodError): ValidationIssue[]{
    return error.issues.map((issue) => {
        return {
            path: issue.path.map(String).join("."),
            message: issue.message
        }
    })
}

export function validate(
    schemas: RequestSchemas
): RequestHandler {
    return (req, res, next) => {
        if (schemas.params){
            const result = schemas.params.safeParse(req.params)
            if(!result.success){
                throw new ValidationError(
                    "Invalid route parameters",
                    400,
                    toIssues(result.error)
                )
            }
            req.params = result.data as {}
        }
        if(schemas.query){
            const result = schemas.query.safeParse(req.query)
            if(!result.success){
                throw new ValidationError(
                    "Invalid query parameters",
                    400,
                    toIssues(result.error)
                )
            }
            Object.defineProperty(req, "query", {
                value: result.data,
                writable: true,
                configurable: true,
                enumerable: true
            })
        }
        if(schemas.body){
            const result = schemas.body.safeParse(req.body)
            if(!result.success){
                throw new ValidationError(
                    "Invalid body parameters",
                    422,
                    toIssues(result.error)
                )
            }
            req.body = result.data
        }
        next()
    }
}
