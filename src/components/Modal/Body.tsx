import classes from './modal.module.scss';
import type { ModalBodyProps } from '@/utils/types';

const ModalBody = ({
  className = '',
  children,
  ...rest
}: ModalBodyProps) => {
  return (
    <div
      className={`${classes.modalBody} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

export default ModalBody;
