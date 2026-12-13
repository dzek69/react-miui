import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of the stitches `Container` of FullLoader
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const fullLoaderRecipe = {
    className: "rm-fullloader",
    // lets a consumer's panda extract this recipe's css when it sees <FullLoader> in their code
    jsx: ["FullLoader"],
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            height: "100%",
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
        },
    },
} satisfies SlotRecipeConfig;

export { fullLoaderRecipe };
