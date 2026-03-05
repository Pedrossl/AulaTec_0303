import { Request, Response } from 'express';
import { db } from '../config/knex';
import { Product } from '../interfaces/product.interface';

export async function getProducts(req:Request, res: Response){
    const data = await db<Product>('product').innerJoin('company',"product.companyId", "company.id")
    .select('product.name','product.price','company.name as company_name')
    return res.status(200).json({data})
}
