import classes from './modal.module.scss';
import { FiX } from 'react-icons/fi';
import type { ModalHeaderProps } from '@/utils/types';

const ModalHeader = ({
  onClose,
  className,
  children,
  titleClass,
  ...rest
}: ModalHeaderProps) => {
  return (
    <div
      className={`${classes.modalHead} ${className}`}
      {...rest}
    >
      <label className={`${classes.title} ${titleClass}`}>{children}</label>
      <button
        className={classes.close}
        onClick={onClose}
        type="button"
        aria-label="Close"
      >
        <FiX />
      </button>
    </div>
  );
};

export default ModalHeader;
