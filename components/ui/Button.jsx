import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5',
    secondary: 'bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-blue-600',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900',
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }
  
  // Merge onClick and onTouchStart for mobile compatibility
  const { onClick, onTouchStart, ...restProps } = props;
  const handleClick = (e) => {
    if (onClick) onClick(e);
  };
  const handleTouchStart = (e) => {
    if (onTouchStart) onTouchStart(e);
    // Also trigger onClick for touch
    if (onClick) onClick(e);
  };
  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      {...restProps}
    >
      {children}
    </button>
  );
}

export default Button