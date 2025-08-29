// Global error handling middleware
export const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err)
  
  // Default error
  let statusCode = 500
  let message = 'Internal Server Error'
  
  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400
    message = 'Validation Error'
  } else if (err.code === '23505') { // PostgreSQL unique constraint violation
    statusCode = 400
    message = 'Duplicate entry'
  } else if (err.code === '23503') { // PostgreSQL foreign key constraint violation
    statusCode = 400
    message = 'Referenced record not found'
  } else if (err.code === '42P01') { // PostgreSQL undefined table
    statusCode = 500
    message = 'Database table not found'
  } else if (err.code === '28P01') { // PostgreSQL authentication failed
    statusCode = 500
    message = 'Database authentication failed'
  } else if (err.code === '3D000') { // PostgreSQL database does not exist
    statusCode = 500
    message = 'Database does not exist'
  }
  
  // Send error response
  res.status(statusCode).json({
    error: message,
    message: err.message || 'An unexpected error occurred',
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
      details: err
    })
  })
}
