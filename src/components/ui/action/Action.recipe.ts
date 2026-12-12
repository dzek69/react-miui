import type { SlotRecipeConfig } from "@pandacss/dev";

import { borderPxToRem, dimensionsPxToRem, fontPxToRem } from "../../../theme";

// 1:1 port of Action.styled.ts
//
// The stitches version had two separate styled components for the `<a>` and the `<button>` form,
// which meant two different classes for one component — and `Action.toString()` could only point
// at one of them (the button). A single `control` slot covers both, with the button-only resets
// scoped by element, so the selector export now matches every form Action can take.
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const actionRecipe = {
    className: "rm-action",
    // lets a consumer's panda extract this recipe's css when it sees <Action> in their code
    jsx: ["Action"],
    staticCss: ["*"],
    slots: ["control", "circle", "badge"],
    base: {
        control: {
            "display": "inline-flex",
            "flexDirection": "column",
            "alignItems": "center",
            "gap": dimensionsPxToRem(18),

            "&:is(button)": {
                border: "none",
                padding: 0,
                background: "none",
            },
        },
        circle: {
            height: dimensionsPxToRem(102),
            width: dimensionsPxToRem(102),
            borderRadius: dimensionsPxToRem(102),
            border: `${borderPxToRem(1)} solid {colors.buttonBorder}`,
            background: "{colors.background}",
            padding: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
        },
        badge: {
            position: "absolute",
            background: "{colors.red1}",
            color: "{colors.background}",
            fontWeight: "bold",
            top: "-25%",
            right: "-25%",
            overflow: "hidden",
            display: "flex",
            fontSize: fontPxToRem(17),
            padding: dimensionsPxToRem(17),
            width: dimensionsPxToRem(60),
            height: dimensionsPxToRem(60),
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
        },
    },
} satisfies SlotRecipeConfig;

export { actionRecipe };
