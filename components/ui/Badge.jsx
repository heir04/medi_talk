import React from 'react'

const Badge = ({ children, variant = 'blue', className = '' }) => {
  const variants = {
    blue: 'bg-blue-100 text-blue-700 border border-blue-200',
    green: 'bg-green-100 text-green-700 border border-green-200',
    purple: 'bg-purple-100 text-purple-700 border border-purple-200',
    gray: 'bg-gray-100 text-gray-700 border border-gray-200',
  }
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

export default Badge