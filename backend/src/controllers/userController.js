import { getPool } from '../database/connection.js'

// Get all users
export const getUsers = async (req, res, next) => {
  try {
    const pool = getPool()
    const result = await pool.query(
      'SELECT id, name, email, created_at FROM users ORDER BY created_at DESC'
    )
    
    res.json(result.rows)
  } catch (error) {
    next(error)
  }
}

// Get user by ID
export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params
    const pool = getPool()
    
    const result = await pool.query(
      'SELECT id, name, email, created_at FROM users WHERE id = $1',
      [id]
    )
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' })
    }
    
    res.json(result.rows[0])
  } catch (error) {
    next(error)
  }
}

// Create new user
export const createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body
    const pool = getPool()
    
    // Check if user already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    )
    
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'User with this email already exists' })
    }
    
    // Create new user
    const result = await pool.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email, created_at',
      [name, email]
    )
    
    res.status(201).json(result.rows[0])
  } catch (error) {
    next(error)
  }
}

// Update user
export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params
    const { name, email } = req.body
    const pool = getPool()
    
    // Check if user exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE id = $1',
      [id]
    )
    
    if (existingUser.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' })
    }
    
    // Check if email is already taken by another user
    if (email) {
      const emailCheck = await pool.query(
        'SELECT id FROM users WHERE email = $1 AND id != $2',
        [email, id]
      )
      
      if (emailCheck.rows.length > 0) {
        return res.status(400).json({ error: 'Email already taken by another user' })
      }
    }
    
    // Update user
    const result = await pool.query(
      'UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email), updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING id, name, email, created_at, updated_at',
      [name, email, id]
    )
    
    res.json(result.rows[0])
  } catch (error) {
    next(error)
  }
}

// Delete user
export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params
    const pool = getPool()
    
    // Check if user exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE id = $1',
      [id]
    )
    
    if (existingUser.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' })
    }
    
    // Delete user
    await pool.query('DELETE FROM users WHERE id = $1', [id])
    
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
