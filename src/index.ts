/**
 * Modal SDK - Main Entry Point
 * Export all components and hooks
 */

// Components
export { default as Modal } from './components/Modal';
export { default as ModalHeader } from './components/Modal/Header';
export { default as ModalBody } from './components/Modal/Body';
export { default as ModalFooter } from './components/Modal/Footer';
export { default as Flex } from './components/Flex';

// Hooks
export { default as usePortal } from './hooks/usePortal';

// Types
export type {
  ModalProps,
  ModalHeaderProps,
  ModalBodyProps,
  ModalFooterProps,
  FlexProps
} from './utils/types';

// Styles
import './styles/global.scss';
