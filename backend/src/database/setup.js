import { getPool } from './connection.js'
import dotenv from 'dotenv'

dotenv.config()

const setupDatabase = async () => {
  const pool = getPool()
  
  try {
    console.log('🚀 Starting database setup...')
    
    // Create users table
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
    
    // Create posts table (example of related data)
    const createPostsTable = `
      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(200) NOT NULL,
        content TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
    
    // Execute table creation
    await pool.query(createUsersTable)
    console.log('✅ Users table created/verified')
    
    await pool.query(createPostsTable)
    console.log('✅ Posts table created/verified')
    
    // Insert sample data if users table is empty
    const checkUsers = await pool.query('SELECT COUNT(*) FROM users')
    if (parseInt(checkUsers.rows[0].count) === 0) {
      console.log('📝 Inserting sample users...')
      
      const sampleUsers = [
        { name: '田中太郎', email: 'tanaka@example.com' },
        { name: '佐藤花子', email: 'sato@example.com' },
        { name: '鈴木一郎', email: 'suzuki@example.com' },
        { name: '高橋美咲', email: 'takahashi@example.com' },
        { name: '渡辺健太', email: 'watanabe@example.com' }
      ]
      
      for (const user of sampleUsers) {
        await pool.query(
          'INSERT INTO users (name, email) VALUES ($1, $2)',
          [user.name, user.email]
        )
      }
      
      console.log(`✅ Inserted ${sampleUsers.length} sample users`)
    } else {
      console.log('ℹ️  Users table already contains data')
    }
    
    console.log('🎉 Database setup completed successfully!')
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message)
    throw error
  } finally {
    await pool.end()
  }
}

// Run setup if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  setupDatabase()
    .then(() => {
      console.log('✨ Setup script finished')
      process.exit(0)
    })
    .catch((error) => {
      console.error('💥 Setup script failed:', error)
      process.exit(1)
    })
}

export { setupDatabase }
