import type { SlotRecipeConfig } from "@pandacss/dev";

import { borderPxToRem, dimensionsPxToRem } from "../../../theme";

const sharedValueStyles = {
    position: "absolute",
    top: 0,
    height: "100%",
    borderRadius: "9999px",
    border: `${borderPxToRem(1)} solid {colors.border}`,
    background: "{colors.background}",
} as const;

// 1:1 port of Progress.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const progressRecipe = {
    className: "rm-progress",
    // lets a consumer's panda extract this recipe's css when it sees <Progress> in their code
    jsx: ["Progress"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root", "background", "value"],
    base: {
        root: {
            "height": dimensionsPxToRem(20),
            "position": "relative",
            "overflow": "hidden",

            "--value-border-color": "token(colors.blue5)",
            "--value-background-color": "token(colors.blue4)",
            "--container-border-color": "token(colors.border)",
            "--container-background-color": "token(colors.toggleBgDisabled)",
        },
        background: {
            ...sharedValueStyles,

            borderColor: "var(--container-border-color)",
            background: "var(--container-background-color)",
            width: "100%",
        },
        value: {
            ...sharedValueStyles,

            borderColor: "var(--value-border-color)",
            background: "var(--value-background-color)",
            transition: "right 0.3s, border-width 0.3s, left 0.3s",
        },
    },
    variants: {
        size: {
            big: {
                root: {
                    height: dimensionsPxToRem(40),
                },
            },
        },
        zero: {
            true: {
                value: {
                    borderWidth: 0,
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { progressRecipe };
