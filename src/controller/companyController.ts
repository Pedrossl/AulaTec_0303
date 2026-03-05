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

export async function deleteCompany(req:Request, res: Response){
    const id = +req.params.id // Number(req.params.id)
    const company = await db<Company>("company").where({id}).first()
    if(!company){
        return res.status(404).json({error:"Empresa não encontrada."})
    }
    await db<Company>("company").where({id}).del()
    return res.status(200).json({message:"Deletado com sucesso", company})
}
