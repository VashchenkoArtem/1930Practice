import type { CartRepository } from "../../domain/cart/repository";
import { NotFoundError } from "../../shared/errors";
import type { CartService, CartView } from "./cart.types";

export function createCartService(repository: CartRepository): CartService{
    async function getCart(userId: number): Promise<CartView>{
        const rows = await repository.getAll(userId)
        const cart: CartView = {
            items: [],
            totalCount: 0,
            totalPrice: 0
        }
        for (const { productId, countItem, product } of rows){
            const subtotal = product.price * countItem
            cart.items.push({ 
                productId, 
                name: product.name, 
                price: product.price, 
                countItem: countItem, 
                subtotal 
            })
            cart.totalCount += countItem
            cart.totalPrice += subtotal
        }
        return cart
    }
    return {
        async getAll(userId){
            return getCart(userId)
        },
        async add(userId, productId){
            await repository.add(userId, productId)
            return getCart(userId)
        },
        async setCount(userId, productId, count){
            const changed = await repository.setCount(userId, productId, count) 
            if (!changed) throw new NotFoundError("Cart item")
            return getCart(userId)
        },
        async remove(userId, productId){
            const removed = await repository.remove(userId, productId)
            if (!removed){
                throw new NotFoundError("Cart item")
            }
            return getCart(userId)
        }
    }
}