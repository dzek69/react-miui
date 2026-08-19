import type { SlotRecipeConfig } from "@pandacss/dev";

import { pxToRem } from "../../../theme";

// 1:1 port of the `StyledList` definition that used to live in List.tsx
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const listRecipe = {
    className: "rm-list",
    // lets a consumer's panda extract this recipe's css when it sees <List> in their code
    jsx: ["List"],
    // the `inset` variant is applied at runtime inside the library, never as a jsx prop
    // in consumer code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {

            margin: `0 ${pxToRem(23)}`,
            padding: 0,
        },
    },
    variants: {
        inset: {
            true: {
                root: { margin: 0 },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { listRecipe };
