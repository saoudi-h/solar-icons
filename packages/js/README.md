# @solar-icons/js

Vanilla JavaScript DOM injection library for Solar Icons. This package provides 12,162 SVG icons across 6 styles (Bold, Broken, Linear, Outline, Bold Duotone, Line Duotone), optimized for environments without a virtual DOM.

## Features

- **12,162 SVGs:** 2,027 unique icons in 6 styles. Original artwork by 480 Design; new original additions are MIT.
- **Tree-shakeable:** Import only the icons you use.
- **Vanilla DOM injection:** Injects SVG markup into elements based on their `data-solar` attributes.
- **Global configuration:** Override size, color, and stroke width globally via CSS variables (`--solar-color`, `--solar-size`).
- **Duotone support:** Secondary color controls for `bold-duotone` and `line-duotone` styles.
- **Zero dependencies:** String-based rendering.

## Install

```sh
npm install @solar-icons/js
```

## Usage

First, define placeholders in your HTML. The default attribute is `data-solar`.

```html
<i data-solar="home-linear"></i> <i data-solar="login-bold"></i>
```

Then, import the specific icons you need and initialize the library. The `createIcons` function will parse the `data-solar` attributes, convert them to pascal case, and match them against the provided icons object.

```js
import { createIcons } from '@solar-icons/js'
import { LoginBoldIcon } from '@solar-icons/js/bold/login'
import { HomeLinearIcon } from '@solar-icons/js/linear/home'

createIcons({
    icons: {
        HomeLinearIcon,
        LoginBoldIcon,
    },
})
```

## Documentation

For installation guides, API reference, and a searchable icon catalog, visit the [JS Documentation](https://solar-icons.dev/docs/v2/packages/js).

## License

Package code and new original icons are MIT. Original 480 Design artwork and corrections are CC BY 4.0; preserve attribution and the included LICENSE-THIRD-PARTY notice.
