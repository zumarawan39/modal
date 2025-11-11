import type { ReactNode, HTMLAttributes, ElementType } from 'react';

/**
 * Modal Props
 */
export interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  id?: string;
  size?: 'small' | 'medium' | 'large' | 'sm' | 'md' | 'lg' | string;
  className?: string;
  children: ReactNode;
}

/**
 * Modal Header Props
 */
export interface ModalHeaderProps extends HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  className?: string;
  titleClass?: string;
  children: ReactNode;
}

/**
 * Modal Body Props
 */
export interface ModalBodyProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}

/**
 * Modal Footer Props
 */
export interface ModalFooterProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}

/**
 * Flex Props
 */
export interface FlexProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  // Flex properties
  flex?: boolean;
  inline?: boolean;
  // Direction
  row?: boolean;
  rReverse?: boolean;
  column?: boolean;
  cReverse?: boolean;
  // Fill
  fill?: boolean;
  // Wrap
  nowrap?: boolean;
  wrap?: boolean;
  wrapReverse?: boolean;
  // Justify Content
  justifyStart?: boolean;
  justifyEnd?: boolean;
  justifyFlexStart?: boolean;
  justifyFlexEnd?: boolean;
  justifyCenter?: boolean;
  justifyBetween?: boolean;
  justifyAround?: boolean;
  // Align Items
  itemsStart?: boolean;
  itemsEnd?: boolean;
  itemsCenter?: boolean;
  itemsBaseline?: boolean;
  itemsStretch?: boolean;
  // Align Self
  selfStart?: boolean;
  selfEnd?: boolean;
  selfCenter?: boolean;
  selfBaseline?: boolean;
  selfStretch?: boolean;
  // Align Content
  contentStart?: boolean;
  contentEnd?: boolean;
  contentCenter?: boolean;
  contentAround?: boolean;
  contentStretch?: boolean;
  // Size
  equal?: boolean;
  double?: boolean;
}
