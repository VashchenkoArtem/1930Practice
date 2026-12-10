import { isStructuredError } from "@prisma/orm-postgres/utils";
import type {
	CreateProductInput,
	ProductRepository,
} from "../domain/product/repository.js";
import type { Database } from "../prisma/db.js";
import { ConflictError, NotFoundError } from "../shared/errors.js";

export function createProductRepository(database: Database): ProductRepository {
	return {
		async getAllProducts({ take = 2, offset = 0, categoryId }) {
			const products = database.orm.public.Product
			const filteredProducts = categoryId == undefined
				? products
				: products.where({ categoryId: categoryId})
			
			const data = await filteredProducts
				.include("category")
				.orderBy((product) => product.id.asc())
				.offset(offset)
				.limit(take)
				.all()
			console.log(offset, take)
			const { total } = await filteredProducts.aggregate((product) => ({
				total: product.count()
			}))
			return {
				data, total
			}
		},

   

		async createProduct(product) {
			try {
				const { categoryId, ...fields } = product;
				return database.orm.public.Product.create({
					...fields,
					categoryId,
					category: (category) => category.connect({ id: categoryId }),
				});
			} catch (error) {
				if (error instanceof Error && "sqlState" in error) {
					if (error.sqlState === "23505") {
						throw new ConflictError("Product");
					}
					if (
						isStructuredError(error) &&
						error.code === "ORM.RELATION_ROW_MISSING"
					) {
						throw new NotFoundError("Category");
					}
				}
				throw error;
			}
		},
		async findProductById(id) {
			return await database.orm.public.Product.where({ id: id })
				.include("category")
				.first();
		},

		async findProductByTitle(name) {
			return await database.orm.public.Product.where({ name: name })
				.include("category")
				.first();
		},
	};
}
