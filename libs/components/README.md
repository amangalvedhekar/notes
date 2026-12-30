# @amangalvedhekar/components

This library was generated with [Nx](https://nx.dev).

## Running unit tests

Run `nx test @amangalvedhekar/components` to execute the unit tests via [Jest](https://jestjs.io).

## Themed icons

`ThemeProvider` follows device appearance when `defaultTheme` is omitted. Pass
`defaultTheme="light"` or `defaultTheme="dark"` to select an explicit appearance.

Use the `ThemedIcon` atom to give a raw SVG icon the nearest theme's foreground
color. Explicit `color` and `stroke` props override the defaults; fixed brand
colors in the SVG remain unchanged. The existing `Icon` atom retains its
success, warning, and error colors.

```tsx
import { Lock, ThemeProvider, ThemedIcon } from '@amangalvedhekar/components';

export const Example = () => (
  <ThemeProvider>
    <ThemedIcon icon={Lock} height={24} width={24} />
  </ThemeProvider>
);
```
