import { Request, Response } from 'express';
import { db } from '../../config/knex';
import { getProducts } from '../productController';

jest.mock('../../config/knex', () => ({
  db: jest.fn(),
}));

const mockReq = () => ({}) as Request;

const mockRes = () => {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('productController', () => {
  afterEach(() => jest.clearAllMocks());

  describe('getProducts', () => {
    it('retorna lista de produtos com status 200', async () => {
      const produtos = [
        { name: 'Notebook', price: 3000, company_name: 'Tech SA' },
        { name: 'Mouse', price: 150, company_name: 'Tech SA' },
      ];

      const queryMock = {
        innerJoin: jest.fn().mockReturnThis(),
        select: jest.fn().mockResolvedValue(produtos),
      };
      (db as unknown as jest.Mock).mockReturnValue(queryMock);

      const req = mockReq();
      const res = mockRes();

      await getProducts(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ data: produtos });
    });

    it('retorna lista vazia quando não há produtos', async () => {
      const queryMock = {
        innerJoin: jest.fn().mockReturnThis(),
        select: jest.fn().mockResolvedValue([]),
      };
      (db as unknown as jest.Mock).mockReturnValue(queryMock);

      const req = mockReq();
      const res = mockRes();

      await getProducts(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ data: [] });
    });
  });
});
