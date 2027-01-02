# @solar-icons/react

React components for Solar Icons. This package provides 12,162 SVG icons across 6 styles (Bold, Broken, Linear, Outline, Bold Duotone, Line Duotone), optimized for React applications.

## Features

- **12,162 SVGs:** 2,027 unique icons in 6 styles. Original artwork by 480 Design; new original additions are MIT.
- **Tree-shakeable:** Import only the icons you use.
- **Global configuration:** Set defaults for size, color, and stroke width using `<SolarProvider>`.
- **Customizable:** Override size, color, and stroke width per icon via props or CSS variables.
- **Duotone support:** Secondary color controls for `bold-duotone` and `line-duotone` styles.
- **TypeScript:** Typed components and props.

## Install

```sh
npm install @solar-icons/react
```

## Usage

```tsx
import { HomeIcon, LoginIcon } from '@solar-icons/react/linear'

function App() {
    return (
        <div>
            <HomeIcon />
            <LoginIcon color="#3b82f6" size={32} strokeWidth={2} />
        </div>
    )
}
```

### Global Configuration (Provider)

Wrap your application in `<SolarProvider>` to set default properties:

```tsx
import { SolarProvider } from '@solar-icons/react'
import { HomeIcon } from '@solar-icons/react/linear'

function App() {
    return (
        <SolarProvider size={24} color="currentColor" strokeWidth={1.5}>
            <HomeIcon />
        </SolarProvider>
    )
}
```

## Documentation

For installation guides, API reference, and a searchable icon catalog, visit the [React Documentation](https://solar-icons.dev/docs/v2/packages/react).

## License

Package code and new original icons are MIT. Original 480 Design artwork and corrections are CC BY 4.0; preserve attribution and the included LICENSE-THIRD-PARTY notice.
