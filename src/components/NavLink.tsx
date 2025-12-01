import { NavLink as RouterNavLink, NavLinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface CustomNavLinkProps extends Omit<NavLinkProps, 'className'> {
  className?: string | ((props: { isActive: boolean }) => string);
  activeClassName?: string;
}

export const NavLink: React.FC<CustomNavLinkProps> = ({ 
  className, 
  activeClassName,
  children,
  ...props 
}) => {
  return (
    <RouterNavLink
      {...props}
      className={({ isActive }) => {
        const baseClass = typeof className === 'function' 
          ? className({ isActive })
          : className || '';
        
        return cn(
          baseClass,
          isActive && activeClassName
        );
      }}
    >
      {children}
    </RouterNavLink>
  );
};
