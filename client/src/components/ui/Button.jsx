import { motion } from 'framer-motion';
import { forwardRef } from 'react';

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  loading = false,
  icon: Icon,
  fullWidth = false,
  ...props 
}, ref) => {
  const baseStyles = "relative inline-flex items-center justify-center font-medium rounded-md transition-base focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-brand-forest text-white hover:bg-brand-deep-green focus-visible:ring-2 focus-visible:ring-brand-forest/20",
    secondary: "bg-brand-offwhite text-brand-forest border border-brand-soft-border hover:bg-brand-cream focus-visible:ring-2 focus-visible:ring-brand-forest/20",
    outline: "border border-brand-soft-border text-brand-forest hover:bg-brand-cream focus-visible:ring-2 focus-visible:ring-brand-forest/20",
    ghost: "text-brand-muted hover:text-brand-forest hover:bg-brand-offwhite focus-visible:ring-2 focus-visible:ring-brand-forest/20",
    danger: "bg-brand-coral text-white hover:bg-[#e86e3c] focus-visible:ring-2 focus-visible:ring-brand-coral/20",
    text: "text-brand-muted hover:text-brand-forest hover:bg-brand-offwhite",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-5 py-3 text-base",
    lg: "px-7 py-3.5 text-lg",
    icon: "p-2.5",
  };

  return (
    <motion.button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      {...props}
    >
      {loading ? (
        <motion.div
          className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      ) : (
        <>
          {Icon && <Icon className="w-5 h-5 mr-2" />}
          {children}
        </>
      )}
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;
