import { string } from "zod";
import type { Product } from "../../../domain/product/entity.js";
import type { ProductService } from "../../../services/products/products.types.js";
import type { ProductHandler } from "./product.types.js";

export function createProductHandler(service: ProductService): ProductHandler {
	return {
		async getAllProducts(req, res) {
			const { take, categoryId } = req.query;

			const takeNum = take ? Number(take) : undefined;
			const categoryIdNum = categoryId ? Number(categoryId) : undefined;

			const products = await service.getProducts(takeNum, categoryIdNum);

			res.status(200).json(products);
		},

		async getProductById(req, res) {
			const productId = Number(req.params.id);

			const product = await service.findProduct(productId);

			res.status(200).json(product);
		},

		async createProduct(req, res) {
			
			const { name, price, image, categoryId } = req.body;
			const createdProduct: Product = await service.createNewProduct({
				name,
				price,
				image,
				categoryId,
			});

			res.status(201).json(createdProduct);
		},
	};
}
