import React from 'react'

const Card = ({ children, className = '', hover = true, onClick, ...props }) => {
  return (
    <div 
      className={`bg-white rounded-xl shadow-lg p-6 ${hover ? 'hover:shadow-xl transition-all duration-300 hover:scale-105' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}
export default Card