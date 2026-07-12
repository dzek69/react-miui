import type { SlotRecipeConfig } from "@pandacss/dev";

import { borderPxToRem, dimensionsPxToRem } from "../../theme";

// slot class is deterministic: `${className}__${slot}`; needed for sibling selectors below
// and for the public `ToggleStyledToggleSelector` export
const CONTROL = ".rm-toggle__control";

// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const toggleRecipe = {
    className: "rm-toggle",
    // lets a consumer's panda extract this recipe's css when it sees <Toggle> in their code
    jsx: ["Toggle"],
    // the `disabled` variant is applied at runtime inside the library, never as a jsx prop
    // in consumer code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root", "control"],
    base: {
        control: {
            boxSizing: "border-box",
            borderRadius: "100px",
            display: "inline-block",
            width: dimensionsPxToRem(44),
            height: dimensionsPxToRem(44),
            border: `${borderPxToRem(1)} solid {colors.orange1Darker}`,
            background: "{colors.orange1}",
            transition: "transform 200ms, background-color 200ms, border-color 200ms",
            transform: `translateX(${dimensionsPxToRem(48)})`,
        },
        root: {
            "display": "inline-flex",
            "alignItems": "center",
            "border": "1px solid #ccc",
            "borderRadius": "100px",
            "position": "relative",
            "lineHeight": 0,
            "width": dimensionsPxToRem(110),
            "height": dimensionsPxToRem(62),
            "paddingLeft": dimensionsPxToRem(8),
            "boxSizing": "border-box",

            "& input": {
                position: "absolute",
                width: 0,
                height: 0,
                overflow: "hidden",
                visibility: "hidden",

                [`&:not(:checked) + ${CONTROL}`]: {
                    transform: "translateX(0)",
                    background: "{colors.toggleHandleBg}",
                    borderColor: "{colors.toggleHandleBorder}",
                },

                [`&[data-undetermined=true] + ${CONTROL}`]: {
                    transform: `translateX(${dimensionsPxToRem(24)})`,
                    background: "{colors.toggleHandleBorder}",
                    borderColor: "{colors.toggleHandleBorder}",
                },

                [`&:disabled:checked + ${CONTROL}`]: {
                    borderColor: "{colors.toggleHandleBorderDisabled}",
                    background: "{colors.toggleHandleBgDisabled}",
                },
            },
        },
    },
    variants: {
        disabled: {
            true: {
                root: {
                    background: "{colors.toggleBgDisabled}",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { toggleRecipe };
