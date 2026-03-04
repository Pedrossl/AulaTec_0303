import { Router } from 'express';
import { createCompany, getCompanies } from '../controller/companyController';

const router = Router()

router.get('/',getCompanies)
router.post('/', createCompany)

export default router
