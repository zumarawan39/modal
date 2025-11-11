# Modal SDK

A reusable, production-ready Modal component library built with React, TypeScript, SCSS, and Tailwind CSS support.

![Version](https://img.shields.io/npm/v/@yourusername/modal-sdk)
![License](https://img.shields.io/npm/l/@yourusername/modal-sdk)
![Downloads](https://img.shields.io/npm/dm/@yourusername/modal-sdk)

## Features

✨ **Modern & Fast**
- Built with React 18+ and TypeScript
- Fully typed components with excellent IDE support
- Tree-shakeable ES modules for optimal bundle size

🎨 **Styling**
- SCSS module support with CSS-in-JS capabilities
- Tailwind CSS integration
- Responsive modal sizes (small, medium, large)

♿ **Accessible**
- Portal-based rendering for z-index management
- Keyboard event support
- Semantic HTML structure

📦 **Developer Experience**
- Zero runtime dependencies (React & React-DOM as peer dependencies)
- Complete TypeScript definitions
- Comprehensive test coverage
- Rollup bundled for multiple module formats (CJS, ESM, UMD)

## Installation

### Using npm

```bash
npm install @yourusername/modal-sdk react react-dom react-icons
```

### Using yarn

```bash
yarn add @yourusername/modal-sdk react react-dom react-icons
```

### Using pnpm

```bash
pnpm add @yourusername/modal-sdk react react-dom react-icons
```

## Quick Start

### Basic Usage

```tsx
import React, { useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from '@yourusername/modal-sdk';
import '@yourusername/modal-sdk/styles';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      {isOpen && (
        <Modal id="main-modal" size="modal-medium">
          <ModalHeader onClose={() => setIsOpen(false)}>
            Welcome
          </ModalHeader>
          <ModalBody>
            <p>This is a modal dialog with custom content.</p>
          </ModalBody>
          <ModalFooter>
            <button onClick={() => setIsOpen(false)}>Close</button>
          </ModalFooter>
        </Modal>
      )}
    </>
  );
}
```

## Components

### Modal

The main modal container component using React Portals.

```tsx
interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  id?: string;
  size?: 'small' | 'medium' | 'large' | string;
  className?: string;
  children: ReactNode;
}
```

**Props:**
- `id` - Unique identifier for the modal (default: auto-generated)
- `size` - Modal size class (default: 'modal-medium')
- `className` - Additional CSS classes
- `children` - Modal content

### ModalHeader

Header component with close button support.

```tsx
interface ModalHeaderProps extends HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  className?: string;
  titleClass?: string;
  children: ReactNode;
}
```

**Props:**
- `onClose` - Callback when close button is clicked
- `titleClass` - Custom title styling
- `children` - Header content/title

### ModalBody

Content area component with flex layout support.

```tsx
interface ModalBodyProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}
```

### ModalFooter

Footer component for action buttons.

```tsx
interface ModalFooterProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}
```

### Flex

Flexible layout component for building responsive layouts.

```tsx
interface FlexProps extends HTMLAttributes<HTMLDivElement> {
  // Direction
  row?: boolean;
  rReverse?: boolean;
  column?: boolean;
  cReverse?: boolean;
  
  // Justify Content
  justifyStart?: boolean;
  justifyEnd?: boolean;
  justifyCenter?: boolean;
  justifyBetween?: boolean;
  justifyAround?: boolean;
  
  // Align Items
  itemsStart?: boolean;
  itemsEnd?: boolean;
  itemsCenter?: boolean;
  itemsStretch?: boolean;
}
```

## Hooks

### usePortal

Hook for managing modal portal elements.

```tsx
const portal = usePortal(id: string, classes: string, size: string): HTMLElement;
```

**Usage:**
```tsx
const portalElement = usePortal('my-modal', 'modal-container', 'modal-large');
```

## CSS/SCSS

### Predefined Modal Sizes

```scss
.modal-small  { max-width: 400px; }
.modal-medium { max-width: 600px; }
.modal-large  { max-width: 900px; }
```

### Custom Styling

Override default styles using SCSS modules:

```scss
import classes from '@yourusername/modal-sdk/dist/styles.css';

<Modal className={classes.customClass}>
  {/* content */}
</Modal>
```

### Tailwind CSS Integration

All components work seamlessly with Tailwind CSS utility classes:

```tsx
<Modal className="flex gap-4">
  <ModalHeader className="text-2xl font-bold">Title</ModalHeader>
  <ModalBody className="p-6">Content</ModalBody>
</Modal>
```

## Advanced Examples

### Controlled Modal State

```tsx
import { Modal, ModalHeader, ModalBody, ModalFooter } from '@yourusername/modal-sdk';

function MyApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({});

  const handleSubmit = async () => {
    try {
      // Submit form
      console.log('Submitting:', formData);
      setIsOpen(false);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Edit</button>

      {isOpen && (
        <Modal id="edit-modal" size="modal-medium">
          <ModalHeader onClose={() => setIsOpen(false)}>
            Edit User
          </ModalHeader>
          <ModalBody>
            <form onChange={(e) => setFormData({...formData})}>
              <input type="text" placeholder="Name" />
              <input type="email" placeholder="Email" />
            </form>
          </ModalBody>
          <ModalFooter>
            <button onClick={() => setIsOpen(false)}>Cancel</button>
            <button onClick={handleSubmit}>Save</button>
          </ModalFooter>
        </Modal>
      )}
    </>
  );
}
```

### Custom Styling with Tailwind

```tsx
<Modal id="custom-modal" size="modal-large">
  <ModalHeader className="bg-blue-600 text-white">
    Notification
  </ModalHeader>
  <ModalBody className="space-y-4">
    <p className="text-gray-700">Check your messages!</p>
  </ModalBody>
  <ModalFooter className="gap-2 justify-end">
    <button className="px-4 py-2 bg-gray-200 rounded">Dismiss</button>
    <button className="px-4 py-2 bg-blue-600 text-white rounded">View</button>
  </ModalFooter>
</Modal>
```

## Testing

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Writing Tests

```tsx
import { render } from '@testing-library/react';
import { Modal, ModalHeader, ModalBody } from '@yourusername/modal-sdk';

describe('Modal', () => {
  it('renders with children', () => {
    const { getByText } = render(
      <Modal id="test">
        <ModalHeader>Title</ModalHeader>
        <ModalBody>Content</ModalBody>
      </Modal>
    );

    expect(getByText('Title')).toBeInTheDocument();
    expect(getByText('Content')).toBeInTheDocument();
  });
});
```

## Building & Publishing

### Build the Library

```bash
npm run build
```

This generates:
- `dist/index.js` - CommonJS bundle
- `dist/index.esm.js` - ES modules bundle
- `dist/index.umd.js` - UMD bundle
- `dist/styles.css` - Compiled styles
- `dist/index.d.ts` - TypeScript definitions

### Publish to npm

#### Step 1: Update Version

```bash
npm version patch  # For bug fixes (1.0.1)
npm version minor  # For features (1.1.0)
npm version major  # For breaking changes (2.0.0)
```

#### Step 2: Login to npm

```bash
npm login
# Enter your npm credentials
```

#### Step 3: Publish

```bash
npm publish
```

For scoped packages:
```bash
npm publish --access public
```

## Configuration Files

### tsconfig.json
TypeScript configuration with path aliases and strict type checking.

### rollup.config.js
Build configuration for generating multiple module formats with optimizations.

### tailwind.config.js
Tailwind CSS theme customization and content paths.

### jest.config.js
Jest test runner configuration with JSDOM environment and TypeScript support.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies

### Peer Dependencies
- react@^17.0.0 || ^18.0.0
- react-dom@^17.0.0 || ^18.0.0
- react-icons@^4.0.0

### Dev Dependencies
See `package.json` for complete list of development dependencies.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Troubleshooting

### Modal not showing?
- Ensure the Modal component is rendered
- Check that the modal container has proper z-index
- Verify CSS is being imported

### Styling not working?
- Import styles: `import '@yourusername/modal-sdk/styles'`
- Check Tailwind CSS is configured in your project
- Verify SCSS/CSS loader in your build configuration

### TypeScript errors?
- Run `npm install`
- Check TypeScript version compatibility
- Rebuild with `npm run build`

## License

MIT © 2024 - Your Name

## Changelog

### v1.0.0
- Initial release
- Modal, ModalHeader, ModalBody, ModalFooter components
- Flex component with layout utilities
- usePortal hook
- Full TypeScript support
- SCSS and Tailwind CSS integration
- Comprehensive testing setup

## Support

For issues, questions, or suggestions:
- GitHub Issues: https://github.com/yourusername/modal-sdk/issues
- Email: your.email@example.com
