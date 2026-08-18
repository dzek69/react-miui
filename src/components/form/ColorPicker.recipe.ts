import type { SlotRecipeConfig } from "@pandacss/dev";

// slot class is deterministic: `${className}__${slot}`; needed for the sibling/child selectors
// below and for the public `ColorPickerColorDisplaySelector` export
const DISPLAY = ".rm-colorpicker__display";

// 1:1 port of ColorPicker.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const colorPickerRecipe = {
    className: "rm-colorpicker",
    // lets a consumer's panda extract this recipe's css when it sees <ColorPicker> in their code
    jsx: ["ColorPicker"],
    // the `variant` variant is applied at runtime inside the library, never as a jsx prop
    // in consumer code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root", "display"],
    base: {
        root: {
            "--selected-color": "#000000",

            "display": "inline-flex",
            "alignItems": "center",

            "& input": {
                width: 0,
                height: 0,
                transform: "scale(0)",
                margin: 0,
                position: "absolute",
                opacity: 0,

                [`&:focus-visible + ${DISPLAY}`]: {
                    outline: "2px solid {colors.focusColor}",
                    outlineOffset: "2px",
                },
            },

            "&:has(input:disabled)": {
                cursor: "not-allowed",

                [`& ${DISPLAY}`]: {
                    opacity: 0.5,
                },
            },

            [`&[data-error=true] > ${DISPLAY}`]: {
                borderColor: "red",
            },
        },
        // TODO pxToRem etc
        display: {
            borderRadius: "50%",
            width: "24px",
            height: "24px",
            display: "inline-flex",
            justifyContent: "center",
            alignItems: "center",
            verticalAlign: "middle",
            boxSizing: "border-box",
            backgroundColor: "var(--selected-color, #000000)",
            border: "1px solid transparent",
        },
    },
    variants: {
        variant: {
            pill: {
                display: {
                    borderRadius: "8px",
                    width: "auto",
                    padding: "0 1em",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    color: "white", // TODO verify if that should be $background
                    fontWeight: "500",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { colorPickerRecipe };
