import { forwardRef } from 'react';

const Badge = forwardRef(({ 
  children, 
  variant = 'muted', 
  size = 'md', 
  className = '', 
  ...props 
}, ref) => {
  const variants = {
    forest: 'badge badge-forest',
    coral: 'badge badge-coral',
    light: 'badge badge-light',
    muted: 'badge badge-muted',
  };

  const sizes = {
    sm: 'badge-sm',
    md: 'badge-md',
    lg: 'badge-lg',
  };

  return (
    <span
      ref={ref}
      className={`${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';

export default Badge;
