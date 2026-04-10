import { Request, Response } from 'express';
import { db } from '../../config/knex';
import { createUser, getUserById, getUsers, updateUser } from '../userController';

jest.mock('../../config/knex', () => ({
  db: jest.fn(),
}));

const mockReq = (params = {}, body = {}) =>
  ({ params, body }) as unknown as Request;

const mockRes = () => {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('userController', () => {
  afterEach(() => jest.clearAllMocks());

  describe('getUsers', () => {
    it('retorna lista de usuários com status 200', async () => {
      const usuarios = [{ id: 1, name: 'Ana', email: 'ana@email.com' }];
      const queryMock = { select: jest.fn().mockResolvedValue(usuarios) };
      (db as unknown as jest.Mock).mockReturnValue(queryMock);

      const req = mockReq();
      const res = mockRes();

      await getUsers(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ data: usuarios });
    });
  });

  describe('getUserById', () => {
    it('retorna usuário pelo id com status 200', async () => {
      const usuario = { id: 1, name: 'Ana', email: 'ana@email.com' };
      const queryMock = { where: jest.fn().mockReturnThis(), first: jest.fn().mockResolvedValue(usuario) };
      (db as unknown as jest.Mock).mockReturnValue(queryMock);

      const req = mockReq({ id: '1' });
      const res = mockRes();

      await getUserById(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ data: usuario });
    });

    it('retorna 404 quando usuário não existe', async () => {
      const queryMock = { where: jest.fn().mockReturnThis(), first: jest.fn().mockResolvedValue(undefined) };
      (db as unknown as jest.Mock).mockReturnValue(queryMock);

      const req = mockReq({ id: '99' });
      const res = mockRes();

      await getUserById(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'Usuario não encontrado.' });
    });
  });

  describe('createUser', () => {
    it('cria usuário e retorna status 201', async () => {
      const queryMock = { insert: jest.fn().mockResolvedValue([1]) };
      (db as unknown as jest.Mock).mockReturnValue(queryMock);

      const req = mockReq({}, { name: 'Ana', email: 'ana@email.com', password: '123' });
      const res = mockRes();

      await createUser(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ message: 'Adicionado com sucesso' });
    });
  });

  describe('updateUser', () => {
    it('atualiza usuário e retorna status 200', async () => {
      const usuario = { id: 1, name: 'Ana' };
      const queryMock = {
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue(usuario),
        update: jest.fn().mockResolvedValue(1),
      };
      (db as unknown as jest.Mock).mockReturnValue(queryMock);

      const req = mockReq({ id: '1' }, { name: 'Ana Souza' });
      const res = mockRes();

      await updateUser(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ message: 'Usuário alterado com sucesso' });
    });

    it('retorna 404 quando usuário não existe', async () => {
      const queryMock = {
        where: jest.fn().mockReturnThis(),
        first: jest.fn().mockResolvedValue(undefined),
      };
      (db as unknown as jest.Mock).mockReturnValue(queryMock);

      const req = mockReq({ id: '99' }, { name: 'Ninguém' });
      const res = mockRes();

      await updateUser(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'Usuário não encontrado' });
    });
  });
});
