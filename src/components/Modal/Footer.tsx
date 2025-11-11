import classes from './modal.module.scss';
import type { ModalFooterProps } from '@/utils/types';

const ModalFooter = ({
  className,
  children,
  ...rest
}: ModalFooterProps) => {
  return (
    <div
      className={`${classes.modalFoot} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

export default ModalFooter;
