import z from "zod"

export const createProductSchema = z.object({
	name: z.string().trim().toUpperCase().min(1).max(100),
	price: z.number().positive(),
	image: z.string().toLowerCase(),
	categoryId: z.number().positive().int()
})

export type CreateProductRequest = z.infer<typeof createProductSchema>

export const productsQuerySchema = z.object({
	take: z.coerce.number().min(1).positive().int().max(100).optional(),
	page: z.coerce.number().int().positive().max(1000).optional(),
	categoryId: z.coerce.number().positive().int().optional(),
})

export type ProductsQuery = z.infer<typeof productsQuerySchema>