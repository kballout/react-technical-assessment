export type ErrorType = {
    response?: {
        data?: {
            message?: string
        }
    }
}

export type CartItem = {
    id: string;
    productId: string;
    quantity: number;
    product?: {
        id: string;
        name: string;
        price: number;
        images: string[];
        stock: number;
    };
}

export type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    compareAtPrice: number;
    images: string[];
    stock: number;
    rating: number;
    reviewCount: number;
    tags: string[];
    specifications: Record<string, string>;
    sku: string;
    categoryId: string;
    featured?: boolean
}

export type Category = {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    parentId: string | null;
    createdAt: string;
}