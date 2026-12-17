export interface CartRow{
    productId: number;
    countItem: number;
    product: {
        name: string;
        price: number;
    } 
}

export interface CartRepository {
    getAll(userId: number ): Promise<CartRow[]>;
    add(userId: number, productId: number): Promise<void>;
    setCount(userId: number, productId: number, count: number): Promise<boolean>;
    remove(userId: number, productId: number): Promise<boolean>;
}