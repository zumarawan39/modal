import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { ModalProps } from '@/utils/types';
import usePortal from '@/hooks/usePortal';

const Modal = ({ 
  size = 'md', 
  id = 'modal-' + Math.random(), 
  className = '', 
  children 
}: ModalProps & { children: ReactNode }) => {
  const portal = usePortal(id, `modal-wrapper ${className}`, size);

  return createPortal(children, portal);
};

export default Modal;
