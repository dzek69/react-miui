import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem } from "../../../theme";

// 1:1 port of EqualActions.styled.ts — `--actions-count` depends on how many children were
// passed, so the component sets it inline; only its fallback lives here
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const equalActionsRecipe = {
    className: "rm-equalactions",
    // lets a consumer's panda extract this recipe's css when it sees <EqualActions> in their code
    jsx: ["EqualActions"],
    // the `vertical` variant is applied at runtime inside the library, never as a jsx prop
    // in consumer code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            "--actions-count": "1",
            "display": "inline-grid",
            "gridTemplateColumns": "repeat(var(--actions-count), 1fr)",
            "gap": dimensionsPxToRem(56),
        },
    },
    variants: {
        vertical: {
            true: {
                root: {
                    gridTemplateColumns: "auto",
                    gridTemplateRows: "repeat(var(--actions-count), 1fr)",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { equalActionsRecipe };
