import "./Animate.css"

const Animate = ({ 
  children, 
  type = 'fadeIn', 
  duration = 700, 
  delay = 0,
  className = '',
  style = {},
  ...props 
}) => {

  const animationStyles = {
    animationDuration: `${duration}ms`,
    animationDelay: `${delay}ms`,
    ...style
  };

  return (
    <div 
      className={`animate-container animate-${type} ${className}`}
      style={animationStyles}
      {...props}
    >
      {children}
    </div>
  )
}

export default Animate;
