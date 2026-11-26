import { string } from "zod";
import type { Product } from "../../../domain/product/entity.js";
import type { ProductService } from "../../../services/products/products.types.js";
import type { ProductHandler } from "./product.types.js";

export function createProductHandler(service: ProductService): ProductHandler {
	return {
		async getAllProducts(req, res) {
			const { take, categoryId } = req.query;

			let takeNum: number | undefined = Number(take);
			let categoryIdNum: number | undefined = Number(categoryId);

			const products = await service.getProducts(takeNum, categoryIdNum);

			res.status(200).json(products);
		},

		async getProductById(req, res) {
			const productId = Number(req.params.id);

			const product = await service.findProduct(productId);

			if (!product) {
				res.status(404).json({
					message: "Product not found",
				});
				return;
			}

			res.status(200).json(product);
		},

		async createProduct(req, res) {
			try {
				const { name, price, image, categoryId } = req.body;
				const createdProduct: Product | null = await service.createNewProduct({
					name,
					price,
					image,
					categoryId,
				});

				if (!createdProduct) {
					res.status(409).json({
						message: "Product already exists",
					});
					return;
				}

				res.status(201).json(createdProduct);
			} catch (error) {
				console.log(error);
				if (error instanceof Error) {
					if (error.message === "PRODUCT_ALREADY_EXSISTS") {
						res.status(409).json({
							message: "Product already exists",
						});
					}
				}
				res.status(500).json({
					message: "Internal server error",
				});
			}
		},
	};
}
