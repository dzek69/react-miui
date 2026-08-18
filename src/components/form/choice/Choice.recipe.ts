import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem } from "../../../theme";

// 1:1 port of Choice.styled.ts (+ ChoiceItem.styled.ts, which only ever existed to give the
// item label a class to export as a selector — hence the style-less `item` slot)
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const choiceRecipe = {
    className: "rm-choice",
    // lets a consumer's panda extract this recipe's css when it sees <Choice> in their code
    jsx: ["Choice"],
    // variants are applied at runtime inside the library, never as jsx props in consumer code,
    // so consumer-side panda can't statically extract them — force generating all of them
    staticCss: ["*"],
    slots: ["root", "item"],
    base: {
        root: {
            "--choice-bg": "token(colors.choiceBg)",
            "--choice-text": "token(colors.choiceText)",
            "--choice-active-bg": "token(colors.choiceActiveBg)",
            "--choice-active-text": "token(colors.choiceActiveText)",
            "--choice-border": "token(colors.choiceBorder)",

            "display": "flex",
            "border": "1px solid var(--choice-border)",
            "position": "relative",
            "borderRadius": "8px",
            "overflow": "hidden",
            "width": "max-content",
            "marginLeft": "auto",
            "marginRight": "auto",

            "& input": {
                "width": 0,
                "height": 0,
                "overflow": "hidden",
                "opacity": 0,
                "margin": 0,
                "position": "absolute",

                "&:checked + span": {
                    color: "var(--choice-active-text)",
                    background: "var(--choice-active-bg)",
                },
            },

            "& span": {
                display: "flex",
                padding: "0 1em",
                flex: 1,
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
                fontSize: fontPxToRem(24),
                color: "var(--choice-text)",
                background: "var(--choice-bg)",
                whiteSpace: "nowrap",
            },

            "& label": {
                flex: 1,
                height: dimensionsPxToRem(89),
                display: "flex",
            },

            "& label + label": {
                borderLeft: "1px solid var(--choice-border)",
            },
        },
        // no styles of its own — it only exists so the item label has a stable class
        item: {},
    },
    variants: {
        wide: {
            true: {
                root: {
                    width: "100%",
                },
            },
        },
        unaligned: {
            true: {
                root: {
                    marginLeft: "unset",
                    marginRight: "unset",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { choiceRecipe };
