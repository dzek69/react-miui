# Upgrading a consumer app to the Panda.css version

Notes for apps that used react-miui while it was styled with Stitches. See `CHANGELOG.md` for the
full list of breaking changes; this file collects the things that are easy to get wrong.

## ⚠️ Props named like CSS properties are swallowed by panda's `styled()`

This is the one that bites silently — no type error, no console warning, just a prop that never
arrives and a stray CSS declaration instead.

Panda's JSX factory splits the props it receives. Anything panda's `isCssProperty()` recognises is
treated as a **style prop** and is **not forwarded to the wrapped component**:

```tsx
import { styled } from "../styled-system/jsx";

const StyledHeader = styled(Header, { base: { background: "red" } });

<StyledHeader position={"left"}>…</StyledHeader>
//            ^^^^^^^^ becomes `position: left` in CSS; Header falls back to its default "top"
```

Stitches forwarded these fine, so existing `styled(Component, …)` wrappers change behaviour
without complaining.

### The fix

Name the props explicitly in the factory's third argument:

```tsx
const StyledHeader = styled(Header, { base: { … } }, { forwardProps: ["position"] });
```

### Props affected in react-miui

| Prop       | Components                                                  |
|------------|-------------------------------------------------------------|
| `position` | `Header`, `StickyHeader`, `StickyHeader.Content`, `Modal`   |
| `inset`    | `List`, `List.Item`, `List.Header`                          |
| `color`    | `Checkbox`, `Loader`                                        |
| `content`  | `Tooltip`                                                   |
| `outline`  | `Button`                                                    |

Regenerate this list after adding a prop or a recipe variant — panda decides by name only, so any
new prop called `gap`, `order`, `filter`, `size`, `content`, `direction`… lands in the same trap.
The check is one call:

```js
const { isCssProperty } = require("@pandacss/is-valid-prop");
isCssProperty("inset"); // true — `inset` is the top/right/bottom/left shorthand
```

Note this only applies to components wrapped in panda's `styled()`. Rendering `<Header position="left" />`
directly is unaffected.

## The `css` prop is gone

Every migrated component takes `className` instead. Panda extracts styles at build time, so a
runtime `css` prop cannot work — the class name would be generated with no CSS behind it.

```tsx
<List.Item css={{ fontSize: 16 }}>        →  <List.Item className={css({ fontSize: 16 })}>
<List.Item css={x ? undefined : { … }}>   →  <List.Item className={x ? undefined : someClass}>
```

**Style objects transfer verbatim.** Panda appends `px` to bare numbers exactly like stitches did
(`gap: 20` → `20px`, `fontSize: 16` → `16px`) and leaves unitless properties alone (`flex: 0`,
`minWidth: 0`). No value needs rewriting.

The one thing that cannot be carried over is a value computed at runtime:

```tsx
<Thing css={{ height: `${percent}%` }}>   →  <Thing style={{ height: `${percent}%` }}>
```

For anything more involved than a single declaration, set a CSS custom property inline and consume
it in the stylesheet — that is how `Checkbox` (`--color`) and `ColorPicker` (`--selected-color`)
handle their dynamic values.

## ⚠️ The shorthand utils are not panda's utils

Values transfer verbatim (above), but the five shorthands react-miui registered in its Stitches
config do not. Panda has its own `px`/`py`/`mx`/`my` and they expand to **logical** properties,
while ours always expanded to the physical ones:

| in a stitches style object | what react-miui meant | what panda's own shorthand does |
|----------------------------|----------------------|---------------------------------|
| `px: v`                    | `paddingLeft` + `paddingRight` | `padding-inline: v` |
| `py: v`                    | `paddingTop` + `paddingBottom` | `padding-block: v`  |
| `mx: v`                    | `marginLeft` + `marginRight`   | `margin-inline: v`  |
| `my: v`                    | `marginTop` + `marginBottom`   | `margin-block: v`   |
| `size: v`                  | `width` + `height`             | **no such utility** — use `boxSize` |

The first four compile fine and look identical in LTR; they only diverge in RTL. Spell the
longhands out instead of trusting the shorthand to mean the same thing:

```ts
py: pxToRem(23)   →   paddingTop: pxToRem(23), paddingBottom: pxToRem(23)
size: 64          →   boxSize: 64
```

`size` is the loud one: panda has no `size` utility, so it passes the name straight through to CSS
as a dead `size: 64` declaration that browsers ignore. TypeScript does reject it
(`TS2769: No overload matches this call`), so it only slips past if the error is silenced.

`boxSize` is a genuine 1:1 replacement — it transforms to `{ width, height }`, and neither has a
directional variant, so there is nothing to get wrong.

## `styled(Component, …)` still exists

Panda ships its own `styled`, so wrappers survive the move — the style object just gains a `base`
key, and the import moves to the app's own generated `styled-system/jsx` (requires
`jsxFramework: "react"` in the app's `panda.config.ts`):

```tsx
import { styled } from "react-miui";              →  import { styled } from "../styled-system/jsx";
const Value = styled(List.Item.Value, { … });     →  const Value = styled(List.Item.Value, { base: { … } });
```

Mind the props warning at the top of this file when doing so.

## Bare styled components became real components

Some exports used to be plain Stitches `styled()` results and are ordinary components now, so they
can no longer be extended with `styled()` from the *stitches* import or given a `css` prop:
`Card`, `StickyHeader.Content`, `List.Item.Value`.
