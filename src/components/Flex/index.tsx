import type { ReactNode } from 'react';
import classes from './flex.module.scss';
import type { FlexProps } from '@/utils/types';

/**
 * Flex Box Component
 */
const Flex = ({
  children,
  as = 'div',
  className,
  ...rest
}: FlexProps & { children: ReactNode }) => {
  const styles = Object.keys(rest).reduce(
    (style, css) => `${style} ${classes[css as keyof typeof classes] || ''}`,
    `${classes.flex}`
  );

  return (
    <div className={`${styles} ${className || ''}`.trim()}>
      {children}
    </div>
  );
};

export default Flex;
