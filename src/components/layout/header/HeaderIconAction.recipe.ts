import type { SlotRecipeConfig } from "@pandacss/dev";

import { borderPxToRem, pxToRem } from "../../../theme";
import { rippleHostStyles } from "../../../utils/useRipple.panda";

// 1:1 port of HeaderIconAction.styled.ts — the stitches version had one shared `css()` used
// by both the `button` and the `a` element, so a single `control` slot covers both
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const headerIconActionRecipe = {
    className: "rm-headericonaction",
    // lets a consumer's panda extract this recipe's css when it sees <HeaderIconAction> in their code
    jsx: ["HeaderIconAction"],
    staticCss: ["*"],
    slots: ["control", "icon"],
    base: {
        control: {
            ...rippleHostStyles,
            width: pxToRem(30),
            height: pxToRem(30),
            background: "none",
            borderRadius: "666px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            border: borderPxToRem(2),
            color: "currentColor",
        },
        icon: {
            width: "16px",
            height: "16px",
            display: "block",
            fill: "currentColor",
        },
    },
} satisfies SlotRecipeConfig;

export { headerIconActionRecipe };
