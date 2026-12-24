import { Router, type RequestHandler } from "express";
import type { ProductHandler } from "../handlers/product/product.types.js";
import { validate } from "../middlewares/validate.js";
import { createProductSchema, productsQuerySchema } from "../dto/product/requests.js";
import { IdParamsSchema } from "../dto/common.js";

export function createProductRouter(
	handler: ProductHandler,
	requireAuth: RequestHandler,
	requireAdmin: RequestHandler
) {
	const productRouter = Router();

/**
 * @swagger
 * /products:
 *   get:
 *     tags: [Products]
 *     summary: Отримати список товарів
 *     parameters:
 *       - name: page
 *         in: query
 *         schema: { type: integer, minimum: 1, maximum: 10000, default: 1 }
 *       - name: take
 *         in: query
 *         schema: { type: integer, minimum: 1, maximum: 100, default: 10 }
 *       - name: categoryId
 *         in: query
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Сторінка товарів
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ProductsPage"
 *       400:
 *         $ref: "#/components/responses/InvalidQuery"
 */

	productRouter.get("/", validate({ query: productsQuerySchema }) ,handler.getAllProducts);
	
	productRouter.get("/:id", validate({ params: IdParamsSchema}), handler.getProductById);
	productRouter.post("/", requireAuth, requireAdmin, validate({ body: createProductSchema }), handler.createProduct);

	return productRouter;
}
