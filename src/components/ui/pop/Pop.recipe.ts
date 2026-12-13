import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem } from "../../../theme";
import { rippleHostStyles } from "../../../utils/useRipple.panda";

// slot class is deterministic: `${className}__${slot}`; needed for the sibling selector below
const LIST_ITEM = ".rm-pop__listItem";

// 1:1 port of Pop.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const popRecipe = {
    className: "rm-pop",
    // lets a consumer's panda extract this recipe's css when it sees <Pop> in their code
    jsx: ["Pop"],
    staticCss: ["*"],
    slots: ["overlay", "list", "listItem", "button", "icon", "fakeIcon"],
    base: {
        overlay: {
            position: "fixed",
            background: "#0000004c",
            inset: 0,
            zIndex: 4,
        },
        list: {
            zIndex: 5,
            position: "absolute",
            background: "{colors.background}",
            margin: 0,
            padding: 0,
            listStyleType: "none",
        },
        listItem: {
            margin: 0,
            padding: 0,
            listStyleType: "none",

            [`${LIST_ITEM} + &`]: {
                borderTop: "1px solid {colors.border}",
            },
        },
        button: {
            ...rippleHostStyles,

            border: "none",
            background: "{colors.background}",
            height: dimensionsPxToRem(116),
            padding: `0 ${dimensionsPxToRem(42)}`,
            boxSizing: "border-box",
            width: "100%",
            minWidth: dimensionsPxToRem(460),
            textAlign: "left",
            color: "{colors.popText}",
            fontSize: fontPxToRem(26),
            fontWeight: "revert",
            display: "flex",
            alignItems: "center",
        },
        icon: {
            fill: "currentColor",
            marginRight: dimensionsPxToRem(42),
        },
        fakeIcon: {
            display: "inline-block",
            width: "16px",
            height: "16px",
            marginRight: dimensionsPxToRem(42),
        },
    },
} satisfies SlotRecipeConfig;

export { popRecipe };
