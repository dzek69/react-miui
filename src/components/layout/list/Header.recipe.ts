import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem } from "../../../theme";

// slot class is deterministic: `${className}__${slot}`
const ITEM_INNER = ".rm-listitem__inner";

// 1:1 port of the `StyledHeader` / `StyledContent` definitions that used to live in Header.tsx.
//
// A header renders as a list item (a `<ul>` may only contain `<li>`), so these rules have to beat
// the item recipe's own base rules. Stitches got that for free from `styled(Item, ...)`; here the
// `&&` doubles the class, which lifts specificity to (0,2,0) and makes the win independent of the
// order the recipes happen to be emitted in.
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const listHeaderRecipe = {
    className: "rm-listheader",
    // lets a consumer's panda extract this recipe's css when it sees <Header> in their code
    jsx: ["Header"],
    // the `inset` variant is applied at runtime inside the library, never as a jsx prop
    // in consumer code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root", "content"],
    base: {
        root: {
            "&&": {
                paddingTop: dimensionsPxToRem(80),
                paddingBottom: dimensionsPxToRem(40),
                fontSize: fontPxToRem(26),
                color: "{colors.sub}",
                textTransform: "uppercase",

                // the inner container belongs to Item, which has no idea it is rendering a header
                [`& ${ITEM_INNER}`]: {
                    minHeight: 0,
                },
            },
        },
        content: {
            flex: 1,
        },
    },
    variants: {
        inset: {
            true: {
                // beats the item recipe's own `inset` padding
                root: { "&&": { paddingLeft: 0, paddingRight: 0 } },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { listHeaderRecipe };
