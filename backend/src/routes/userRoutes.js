import express from 'express'
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/userController.js'
import { validateUser } from '../middleware/validation.js'

const router = express.Router()

// GET /api/users - Get all users
router.get('/', getUsers)

// GET /api/users/:id - Get user by ID
router.get('/:id', getUserById)

// POST /api/users - Create new user
router.post('/', validateUser, createUser)

// PUT /api/users/:id - Update user
router.put('/:id', validateUser, updateUser)

// DELETE /api/users/:id - Delete user
router.delete('/:id', deleteUser)

export { router as userRoutes }
