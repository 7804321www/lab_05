import type { ComponentProps } from 'react';
import { fieldClasses } from './Input';

/** Багаторядкове поле з тим самим оформленням, що й Input. */
export default function Textarea({
  className = '',
  rows = 6,
  ...props
}: ComponentProps<'textarea'>) {
  return <textarea rows={rows} className={`${fieldClasses} ${className}`} {...props} />;
}
