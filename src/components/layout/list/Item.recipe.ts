import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem, pxToRem } from "../../../theme";
import { rippleHostStyles } from "../../../utils/useRipple.panda";

const iconStyles = {

    width: pxToRem(7),
    display: "inline-block",
};

// 1:1 port of Item.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const listItemRecipe = {
    className: "rm-listitem",
    // lets a consumer's panda extract this recipe's css when it sees <Item> in their code
    jsx: ["Item"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root", "inner", "icon"],
    base: {
        root: {
            "listStyleType": "none",
            "margin": 0,
            "padding": 0,

            "fontSize": fontPxToRem(34),

            "&:not(:first-child)": {
                borderTop: "0.37px solid {colors.headerBorder}",
            },

            "& > *": {
                display: "block",
                padding: 0,
                textDecoration: "none",
            },
        },
        inner: {
            ...rippleHostStyles,
            display: "flex",

            minHeight: dimensionsPxToRem(174),
            alignItems: "center",
            gap: "1rem",
            border: "none",
            background: "none",
            width: "100%",
            textAlign: "left",
            fontFamily: "inherit",
            fontSize: "inherit",
        },
        icon: iconStyles,
    },
    variants: {
        inset: {
            true: {
                root: {

                    paddingLeft: dimensionsPxToRem(37),

                    paddingRight: dimensionsPxToRem(37),
                },
            },
        },
        selected: {
            true: {
                root: { color: "{colors.mainColor}" },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { listItemRecipe };
