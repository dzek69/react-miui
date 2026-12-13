import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem } from "../../../theme";
import { rippleHostStyles } from "../../../utils/useRipple.panda";
import { NEGATIVE_PADDING } from "./Modal.recipe";

// 1:1 port of ModalButtons.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const modalButtonsRecipe = {
    className: "rm-modalbuttons",
    // lets a consumer's panda extract this recipe's css when it sees <ModalButtons> in their code
    jsx: ["ModalButtons"],
    // the variant is applied at runtime inside the library, never as a jsx prop in consumer
    // code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root", "button"],
    base: {
        root: {
            display: "flex",
            marginTop: dimensionsPxToRem(100),
            marginLeft: NEGATIVE_PADDING,
            marginRight: NEGATIVE_PADDING,
            marginBottom: NEGATIVE_PADDING,
        },
        button: {
            ...rippleHostStyles,

            "border": "none",
            "borderTop": "1px solid {colors.modalButtonBorder}",
            "background": "{colors.modalButtonBg}",
            "flex": 1,
            "height": dimensionsPxToRem(156),
            "fontWeight": 500,
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",

            "&:not(:first-child)": {
                borderLeft: "1px solid {colors.modalButtonBorder}",
            },

            "&:first-child": {
                borderBottomLeftRadius: dimensionsPxToRem(12),
            },

            "&:last-child": {
                borderBottomRightRadius: dimensionsPxToRem(12),
            },
        },
    },
    variants: {
        variant: {
            main: {
                button: {
                    color: "{colors.mainColor}",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { modalButtonsRecipe };
