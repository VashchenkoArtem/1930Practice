import type { Product, ProductWithCategory } from "./entity.ts";

export interface CreateProductInput {
	name: string;
	price: number;
	image: string;
	categoryId: number;
}

export interface ProductFilter {
	take?: number;
	offset?: number;
	categoryId?: number;
}

export interface ProductListResult {
	data: ProductWithCategory[];
	total: number;
}

export interface ProductRepository {
	getAllProducts: (filter: ProductFilter) => Promise<ProductListResult>;
	createProduct: (product: CreateProductInput) => Promise<Product>;
	findProductById: (id: number) => Promise<ProductWithCategory | null>;
	findProductByTitle: (name: string) => Promise<ProductWithCategory | null>;
}
