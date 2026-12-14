import type { ExpectedContents } from '../tooling/bundle/types.ts';

/**
 * What each component may bring into an app's bundle: the other Forge
 * components it is built from, and the Base UI parts it is built on. A new
 * component needs an entry here, so its cost is a deliberate choice.
 */
export const COMPONENT_CONTENTS: Readonly<Record<string, ExpectedContents>> = {
  Button: { uses: [], baseUiParts: ['button'] },
  ButtonIcon: { uses: ['button'], baseUiParts: ['button'] },
  ButtonLink: { uses: [], baseUiParts: ['use-render'] },
  Flex: { uses: [], baseUiParts: ['use-render'] },
  Grid: { uses: [], baseUiParts: ['use-render'] },
  Heading: { uses: [], baseUiParts: ['use-render'] },
  Field: { uses: [], baseUiParts: ['field', 'fieldset'] },
  Input: { uses: [], baseUiParts: ['field', 'fieldset', 'input'] },
  PasswordInput: {
    uses: ['button', 'button-icon', 'flex', 'input'],
    baseUiParts: ['button', 'field', 'fieldset', 'input', 'use-render'],
    icons: ['HideIcon', 'ShowIcon'],
  },
  Textarea: {
    uses: ['input'],
    baseUiParts: ['field', 'fieldset', 'input'],
  },
  Upload: {
    uses: ['button', 'button-icon', 'flex', 'text'],
    baseUiParts: ['button', 'field', 'fieldset', 'input', 'use-render'],
    icons: ['CloseIcon', 'UploadIcon'],
  },
  UploadAvatar: {
    uses: ['button', 'flex', 'text'],
    baseUiParts: ['button', 'field', 'fieldset', 'input', 'use-render'],
    icons: ['ImageIcon', 'UploadIcon'],
  },
  UploadDropzone: {
    uses: ['button', 'button-icon', 'flex', 'text'],
    baseUiParts: ['button', 'field', 'fieldset', 'input', 'use-render'],
    icons: ['CloseIcon', 'FileIcon', 'UploadIcon'],
  },
  UploadGallery: {
    uses: ['button', 'button-icon', 'flex', 'text'],
    baseUiParts: ['button', 'field', 'fieldset', 'input', 'use-render'],
    icons: ['AddIcon', 'CloseIcon'],
  },
  ModeToggle: {
    uses: ['theme-provider'],
    // Base UI's ToggleGroup brings its toolbar context and composite (roving focus) code.
    baseUiParts: ['floating-ui-react', 'toggle', 'toggle-group', 'toolbar'],
    icons: ['DarkModeIcon', 'LightModeIcon', 'SystemModeIcon'],
  },
  Text: { uses: [], baseUiParts: ['use-render'] },
  Label: { uses: [], baseUiParts: ['use-render'] },
  ThemeProvider: { uses: [], baseUiParts: [] },
  useTheme: { uses: [], baseUiParts: [] },
};

/**
 * The modules a component folder is made of, when it isn't one
 * `<folder>.js`: a compound component keeps each part in its own module.
 * Each must keep `'use client'`.
 */
export const COMPONENT_MODULES: Readonly<Record<string, readonly string[]>> = {
  field: [
    'field-description.js',
    'field-error.js',
    'field-item.js',
    'field-label.js',
    'field-root.js',
    'field-validity.js',
  ],
};

/** The modules of a component folder: its parts, or `<folder>.js`. */
export function componentModules(folder: string): readonly string[] {
  return COMPONENT_MODULES[folder] ?? [`${folder}.js`];
}

/** `AddIcon` → `add-icon`, the icon's file name. */
export function iconFileName(name: string): string {
  return name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}
