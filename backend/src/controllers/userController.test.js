import request from 'supertest'
import app from '../server.js'
import { getPool } from '../database/connection.js'

describe('User Controller', () => {
  let pool

  beforeAll(async () => {
    pool = getPool()
  })

  afterAll(async () => {
    await pool.end()
  })

  describe('GET /api/users', () => {
    it('should return all users', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200)

      expect(Array.isArray(response.body)).toBe(true)
      expect(response.body.length).toBeGreaterThan(0)
      expect(response.body[0]).toHaveProperty('id')
      expect(response.body[0]).toHaveProperty('name')
      expect(response.body[0]).toHaveProperty('email')
    })
  })

  describe('GET /api/users/:id', () => {
    it('should return user by ID', async () => {
      const response = await request(app)
        .get('/api/users/1')
        .expect(200)

      expect(response.body).toHaveProperty('id', 1)
      expect(response.body).toHaveProperty('name')
      expect(response.body).toHaveProperty('email')
    })

    it('should return 404 for non-existent user', async () => {
      await request(app)
        .get('/api/users/999')
        .expect(404)
    })
  })

  describe('POST /api/users', () => {
    it('should create new user with valid data', async () => {
      const newUser = {
        name: 'テストユーザー',
        email: 'test@example.com'
      }

      const response = await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(201)

      expect(response.body).toHaveProperty('id')
      expect(response.body.name).toBe(newUser.name)
      expect(response.body.email).toBe(newUser.email)
    })

    it('should return 400 for invalid email', async () => {
      const invalidUser = {
        name: 'テストユーザー',
        email: 'invalid-email'
      }

      await request(app)
        .post('/api/users')
        .send(invalidUser)
        .expect(400)
    })
  })
})
