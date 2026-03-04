import { Request, Response } from "express";
import { db } from '../config/knex';
import { CreateCompanyDTO } from '../dto/company.dto';
import { Company } from '../interfaces/company.interface';

export async function getCompanies(req:Request,res:Response) {
    const data = await db<Company>("company").select('*')
    return res.status(200).json({data})
}

export async function createCompany (req:Request, res:Response){
    const body:CreateCompanyDTO = req.body
    await db<Company>("company").insert(body)
    res.status(201).json({message:"Adicionado com sucesso"})
}
