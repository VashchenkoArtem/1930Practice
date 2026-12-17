export interface CartView {
    items: {
        productId: number,
        name: string,
        price: number,
        countItem: number,
        subtotal: number
    }[],
    totalCount: number,
    totalPrice: number
}

export interface CartService {
    getAll(userId: number): Promise<CartView>;
    add(userId: number, productId: number): Promise<CartView>;
    setCount(userId: number, productId: number, count: number): Promise<CartView>;
    remove(userId: number, productId: number): Promise<CartView>;
}