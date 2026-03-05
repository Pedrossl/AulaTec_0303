import { Request, Response } from "express";
import { db } from '../config/knex';
import { CreateUserDTO, UpdateUserDTO } from '../dto/user.dto';
import { User } from '../interfaces/user.interface';

export async function getUsers(req: Request, res: Response) {
    // try catch
    const data = await db<User>("user").select("*");
    return res.status(200).json({data})
}

export async function getUserById(req: Request, res: Response){
    const id = +req.params.id
    const data = await db<User>('user').where({id}).first()
    if(!data){
        res.status(404).json({error: "Usuario não encontrado."})
    }
    return res.status(200).json({data})
}

export async function createUser(req: Request, res: Response){
    const body: CreateUserDTO = req.body;
    await db<User>("user").insert(body)
    res.status(201).json({ message: "Adicionado com sucesso" });

}

export async function updateUser(req: Request, res: Response){
    const id = +req.params.id
    const body:UpdateUserDTO = req.body;
    const user = await db<User>('user').where({id}).first()
    if (!user){
        return res.status(404).json({error: "Usuário não encontrado"})
    }
    await db<User>('user').where({id}).update(body)
    return res.status(200).json({message:"Usuário alterado com sucesso"})
}
