import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of the stitches `Gap`
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const gapRecipe = {
    className: "rm-gap",
    // lets a consumer's panda extract this recipe's css when it sees <Gap> in their code
    jsx: ["Gap"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            display: "flex",
            gap: "10px",
            flexDirection: "column",
        },
    },
    variants: {
        row: {
            true: {
                root: {
                    flexDirection: "row",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { gapRecipe };
