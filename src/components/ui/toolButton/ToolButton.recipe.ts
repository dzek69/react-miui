import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem } from "../../../theme";
import { rippleHostStyles } from "../../../utils/useRipple.panda";

// 1:1 port of ToolButton.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const toolButtonRecipe = {
    className: "rm-toolbutton",
    // lets a consumer's panda extract this recipe's css when it sees <ToolButton> in their code
    jsx: ["ToolButton"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            ...rippleHostStyles,

            height: dimensionsPxToRem(79),
            borderRadius: dimensionsPxToRem(10),
            fontWeight: "bold",
            fontSize: fontPxToRem(23),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingInline: dimensionsPxToRem(16),
            background: "white",
            boxSizing: "border-box",
            border: `${dimensionsPxToRem(6)} solid transparent`,
            color: "{colors.toolButtonText}",
        },
    },
    variants: {
        inline: {
            true: {
                root: {
                    width: "auto",
                    display: "inline-flex",
                },
            },
        },
        variant: {
            secondary: {
                root: {
                    border: `${dimensionsPxToRem(6)} solid #ffffff42`,
                    background: "none",
                    color: "white",
                },
            },
            secondaryOnLight: {
                root: {
                    "border": `${dimensionsPxToRem(6)} solid {colors.border}`,
                    "background": "none",
                    "color": "{colors.text}",

                    // emphasize border on hover (more than just the universal tint overlay)
                    "&:hover": {
                        borderColor: "{colors.buttonBorder}",
                    },
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { toolButtonRecipe };
