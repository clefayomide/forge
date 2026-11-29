<!-- forge-ui-skills:start -->
<!-- Managed by @victorolorunfemi/forge-ui-skills. Edits inside this section are replaced on the next install. -->

# Forge UI design system

This project uses Forge UI (`@victorolorunfemi/forge-ui`). Read the `use-forge-ui` skill for setup and imports, and the matching `forge-<component>` skill before using or changing a component.

- Always prefer existing design system components.
- Extend tokens deliberately: add them to the tokens file in both light and dark modes with a semantic name; never use one-off raw values in components.
- Follow established composition patterns: simple components stay single-element (`<Button>`), compound components use Base UI-style namespaced parts (`<Dialog.Root>`, `<Dialog.Trigger>`), and polymorphism uses the `render` prop, never `asChild` or wrapper elements.
- Maintain accessibility standards.
- Don't duplicate existing functionality.
- Support light and dark mode in every UI change.
- Don't add dependencies to the design system without justifying their bundle cost.

<!-- forge-ui-skills:end -->
