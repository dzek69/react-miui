import type { SlotRecipeConfig } from "@pandacss/dev";

import { borderPxToRem, dimensionsPxToRem, fontPxToRem, pxToRem } from "../../../theme";
import { rippleHostStyles } from "../../../utils/useRipple.panda";

// 1:1 port of Button.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const buttonRecipe = {
    className: "rm-button",
    // lets a consumer's panda extract this recipe's css when it sees <Button> in their code
    jsx: ["Button"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            ...rippleHostStyles,

            "height": dimensionsPxToRem(118),
            "background": "{colors.green1}",
            "border": `${borderPxToRem(1)} solid {colors.green1Darker}`,
            "color": "{colors.background}",
            "borderRadius": "1000px",
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "width": "100%",
            "fontSize": fontPxToRem(26),
            "padding": "0 1em",
            "gap": pxToRem(10),

            "&:disabled": {
                opacity: 0.5,
            },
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
        outline: {
            true: {
                root: {
                    background: "{colors.background}",
                    borderColor: "{colors.buttonBorder}",
                    color: "{colors.grey1}",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { buttonRecipe };
