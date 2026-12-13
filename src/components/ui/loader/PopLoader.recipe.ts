import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of the stitches `Container` and `BlockLoader` of PopLoader
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const popLoaderRecipe = {
    className: "rm-poploader",
    // lets a consumer's panda extract this recipe's css when it sees <PopLoader> in their code
    jsx: ["PopLoader"],
    staticCss: ["*"],
    slots: ["root", "loader"],
    base: {
        root: {
            position: "absolute",
            right: "20px",
            top: "20px",
            background: "{colors.background}",
            border: "1px solid {colors.toolbarBorder}",
            borderRadius: "666px",
            padding: "10px",
        },
        loader: {
            display: "block",
        },
    },
} satisfies SlotRecipeConfig;

export { popLoaderRecipe };
