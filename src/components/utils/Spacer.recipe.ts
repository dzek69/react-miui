import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of the stitches `Spacer`
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const spacerRecipe = {
    className: "rm-spacer",
    // lets a consumer's panda extract this recipe's css when it sees <Spacer> in their code
    jsx: ["Spacer"],
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            flex: 1,
        },
    },
} satisfies SlotRecipeConfig;

export { spacerRecipe };
