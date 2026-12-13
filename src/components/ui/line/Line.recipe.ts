import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of the stitches `Line` styled `hr`
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const lineRecipe = {
    className: "rm-line",
    // lets a consumer's panda extract this recipe's css when it sees <Line> in their code
    jsx: ["Line"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            "--miui-line-size": "100px",
            "width": "var(--miui-line-size)",
            "maxWidth": "100%",
            "height": "1px",
            "backgroundColor": "{colors.border}",
            "border": "none",
            "margin": "auto",
        },
    },
    variants: {
        vertical: {
            true: {
                root: {
                    width: "1px",
                    height: "var(--miui-line-size)",
                    maxHeight: "100%",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { lineRecipe };
