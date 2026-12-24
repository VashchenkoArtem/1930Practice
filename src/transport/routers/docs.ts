import { Router } from "express";
import swaggerUi, {type  JsonObject } from "swagger-ui-express";

export function createDocsRouter(document: JsonObject){
    const router = Router()
    router.use("/", swaggerUi.serve, swaggerUi.setup(document))
    
    return router
}