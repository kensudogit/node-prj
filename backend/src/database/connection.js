import pkg from 'pg'
const { Pool } = pkg
import dotenv from 'dotenv'

dotenv.config()

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'node_prj_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'your_password',
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
}

// Create connection pool
const pool = new Pool(dbConfig)

// Test database connection
export const testConnection = async () => {
  try {
    const client = await pool.connect()
    console.log('✅ Database connection test successful')
    client.release()
    return true
  } catch (error) {
    console.error('❌ Database connection test failed:', error.message)
    return false
  }
}

// Connect to database
export const connectDB = async () => {
  try {
    await testConnection()
    console.log('📊 Database pool created successfully')
    return pool
  } catch (error) {
    console.error('❌ Failed to create database pool:', error.message)
    throw error
  }
}

// Get database pool
export const getPool = () => pool

// Close database pool
export const closePool = async () => {
  try {
    await pool.end()
    console.log('🔒 Database pool closed successfully')
  } catch (error) {
    console.error('❌ Error closing database pool:', error.message)
  }
}

// Handle process termination
process.on('SIGINT', async () => {
  console.log('\n🛑 Received SIGINT, closing database pool...')
  await closePool()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  console.log('\n🛑 Received SIGTERM, closing database pool...')
  await closePool()
  process.exit(0)
})
