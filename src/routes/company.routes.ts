import { Router } from 'express';
import { createCompany, deleteCompany, getCompanies } from '../controller/companyController';

const router = Router()

router.get('/',getCompanies)
router.post('/', createCompany)
router.delete('/:id', deleteCompany)
export default router
