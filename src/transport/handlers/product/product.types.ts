import type { Request, RequestHandler, Response } from "express";
import type { ErrorResponse } from "../../dto/errors.js";
import type { CreateProductRequest, ProductsQuery } from "../../dto/product/requests.js";
import type { ProductResponse, ProductsPageResponse } from "../../dto/product/responses.js";

export interface ProductHandler {
	getAllProducts: RequestHandler<{}, ProductsPageResponse, {}, ProductsQuery>;
	getProductById: (
		req: Request,
		res: Response<ProductResponse | ErrorResponse>,
	) => Promise<void>;
	createProduct: (
		req: Request<{}, {}, CreateProductRequest>,
		res: Response<ProductResponse | ErrorResponse>,
	) => Promise<void>;
}
