import { Router } from 'express';
import { createUser, getUserById, getUsers, updateUser } from '../controller/userController';

const router = Router()

router.get('/', getUsers)
router.get('/:id',getUserById)
router.post('/', createUser)
router.put('/:id', updateUser)

export default router
