import type { ProductRepository } from "../../domain/product/repository.js";
import { InvalidDataError, NotFoundError } from "../../shared/errors.js";
import type { ProductService } from "./products.types.js";

export function createProductService(
	repository: ProductRepository,
): ProductService {
	return {
		async getProducts({take = 2, page = 1, categoryId}) {
			const offset = (page - 1) * take
			const { data, total } = await repository.getAllProducts({ take, offset, categoryId }) 
			return {
				data, 
				pagination: { 
					page, take, total, 
					totalPages: Math.ceil(total / take)
				}
			};
		},

		async findProduct(id) {
			const product = await repository.findProductById(id);
			if(!product) throw new NotFoundError("Product")	
			return product
		},

		async createNewProduct(data) {
			const { name, price, image, categoryId } = data;

			if (
				typeof name !== "string" ||
				!name.trim() ||
				typeof price !== "number" ||
				price <= 0 ||
				typeof image !== "string" ||
				!image.trim() ||
				typeof categoryId !== "number" ||
				categoryId <= 0
			) {
				throw new InvalidDataError("Product");
			}
			const product = {
				name: name,
				price: price,
				image: image,
				categoryId: categoryId,
			};

			return await repository.createProduct(product);
		},
	};
}
