import type { ComponentProps } from 'react';
import { fieldClasses } from './Input';

/** Випадний список з оформленням Input. Варіанти передаються як дочірні <option>. */
export default function Select({ className = '', children, ...props }: ComponentProps<'select'>) {
  return (
    <select className={`${fieldClasses} ${className}`} {...props}>
      {children}
    </select>
  );
}
