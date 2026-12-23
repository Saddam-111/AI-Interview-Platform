import { forwardRef } from 'react';
import { User } from 'lucide-react';

const Avatar = forwardRef(({ 
  src, 
  name, 
  size = 'md', 
  className = '',
  ...props 
}, ref) => {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  const initials = name
    ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <div
      ref={ref}
      className={`relative flex-shrink-0 ${sizes[size]} rounded-full border border-brand-soft-border bg-brand-light-green flex items-center justify-center overflow-hidden ${className}`}
      {...props}
    >
      {src ? (
        <img src={src} alt={name || 'Avatar'} className="w-full h-full object-cover" />
      ) : (
        <span className="text-brand-deep-green font-semibold select-none">{initials}</span>
      )}
      {!src && (
        <User className="absolute inset-0 w-full h-full text-brand-deep-green/60 flex items-center justify-center pointer-events-none" />
      )}
    </div>
  );
});

Avatar.displayName = 'Avatar';

export default Avatar;
