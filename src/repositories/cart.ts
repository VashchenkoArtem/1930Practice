import type { CartRepository } from "../domain/cart/repository";
import type { Database } from "../prisma/db";
import { NotFoundError } from "../shared/errors";

export function createCartRepository(database: Database): CartRepository{
    return{
        async getAll(userId){
            const cart = await database.orm.public.Cart.first({
                userId
            })
            if (!cart) return[]
            return database.orm.public.CartItem.where({
                cartId: cart.id
            })
            .include("product")
            .orderBy((item) => item.id.asc())
            .all()
        },
        async add(userId, productId){
            await database.transaction(async (tx) => {
                const models = tx.orm.public
                const product = models.Product.first({
                    id: productId
                })
                if(!product){
                    throw new NotFoundError("Product")
                }
                const cart = await models.Cart.upsert({
                    conflictOn: {userId},
                    create: {userId},
                    update: {userId}
                })
                const key = { cartId: cart.id, productId }
                const item = await models.CartItem.first(key)
                await models.CartItem.upsert({
                    conflictOn: key,
                    create: {...key, countItem: 1},
                    update: {countItem: (item?.countItem ?? 0) + 1}
                })
            })
        },
        async setCount(userId, productId, count) {
            const cart = await database.orm.public.Cart.first({
                userId
            })
            if(!cart){
                return false
            }
            const item = await database.orm.public.CartItem.where({
                cartId: cart.id,
                productId: productId
            }).update({ countItem: count })
            if(item !== null){
                return true
            }
            return false
        },
        async remove(userId, productId) {
            const cart = await database.orm.public.Cart.first({
                userId
            })
            if(!cart){
                return false
            }
            const item = await database.orm.public.CartItem.where({
                cartId: cart.id,
                productId: productId
            }).delete()
            if(item !== null){
                return true
            }
            return false
        },

    }   
}