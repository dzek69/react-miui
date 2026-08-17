import type { SlotRecipeConfig } from "@pandacss/dev";

import { borderPxToRem, dimensionsPxToRem, fontPxToRem } from "../../theme";

// 1:1 port of Select.styled.ts (which composed wrapper/container/label from Input.css.ts)
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const selectRecipe = {
    className: "rm-select",
    // lets a consumer's panda extract this recipe's css when it sees <Select> in their code
    jsx: ["Select"],
    // variants (floating, focused, error...) are applied at runtime inside the library,
    // never as jsx props in consumer code, so consumer-side panda can't statically extract
    // them — force generating all of them
    staticCss: ["*"],
    slots: ["root", "container", "select", "label", "prefix", "suffix"],
    base: {
        root: {
            background: "{colors.background}",
            display: "inline-flex",
            width: "100%",
            borderRadius: "2px",
            padding: 0,
            border: `${borderPxToRem(1)} solid {colors.border}`,
            alignItems: "center",
            position: "relative",
        },
        container: {
            position: "relative",
            display: "flex",
            flex: 1,
            alignSelf: "stretch",
            alignItems: "center",
            backgroundColor: "inherit",
        },
        select: {
            "boxSizing": "border-box",
            "height": dimensionsPxToRem(103),
            "color": "{colors.text}",
            "display": "flex",
            "alignItems": "center",
            "width": "100%",
            "flex": 1,
            "background": "none",
            "fontFamily": "inherit",
            "padding": `0 ${dimensionsPxToRem(36)}`,
            "border": "none",
            "appearance": "auto",

            "&:disabled, &[data-error=true]": {
                color: "inherit",
            },
        },
        label: {
            position: "absolute",
            left: dimensionsPxToRem(36),
            color: "{colors.sub}",
            pointerEvents: "none",
            backgroundColor: "inherit",
            padding: `0 ${dimensionsPxToRem(12)}`,
            marginLeft: `-${dimensionsPxToRem(12)}`,
            maxWidth: "100%",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            transition: "top 150ms ease, font-size 150ms ease, color 150ms ease",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: fontPxToRem(25),
            // tight line box + overflow: hidden (for ellipsis) would clip descenders (y, g, j...)
            lineHeight: "normal",
        },
        // the select keeps its own horizontal padding (unlike Input, where the root pads),
        // so prefix/suffix only need an outer margin — the inner gap comes from the select itself
        prefix: {
            display: "flex",
            color: "{colors.text}",
            marginInlineStart: dimensionsPxToRem(36),
        },
        suffix: {
            display: "flex",
            color: "{colors.text}",
            marginInlineEnd: dimensionsPxToRem(36),
        },
    },
    variants: {
        // no readOnly variant — <select> has no readonly attribute
        disabled: {
            true: {
                root: {
                    background: "{colors.inputDisabledBg}",
                    color: "{colors.inputDisabledText}",
                },
            },
        },
        focused: {
            true: {
                root: {
                    borderColor: "{colors.focusColor}",
                },
            },
        },
        error: {
            true: {
                root: {
                    borderColor: "{colors.pinky2}",
                    color: "{colors.red1}",
                },
            },
        },
        floating: {
            true: {
                label: {
                    top: 0,
                    fontSize: fontPxToRem(17),
                    color: "{colors.text}",
                },
            },
        },
    },
    compoundVariants: [
        {
            floating: true,
            error: true,
            css: {
                label: {
                    // compound variant styles are composed as atomic classes at runtime,
                    // where `{colors.x}` refs don't resolve — plain token names do
                    color: "red1",
                },
            },
        },
    ],
} satisfies SlotRecipeConfig;

export { selectRecipe };
