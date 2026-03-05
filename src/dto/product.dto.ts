import { Product } from '../interfaces/product.interface';

export type createProductDTO = Pick<Product,"name" | "price" | "companyId">
export type updateProductDTO = Partial<Pick<Product, "name" | "price" | "companyId">>;
