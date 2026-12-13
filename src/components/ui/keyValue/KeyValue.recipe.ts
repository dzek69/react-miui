import type { SlotRecipeConfig } from "@pandacss/dev";

import { borderPxToRem, fontPxToRem } from "../../../theme";

// 1:1 port of KeyValue.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const keyValueRecipe = {
    className: "rm-keyvalue",
    // lets a consumer's panda extract this recipe's css when it sees <KeyValue> in their code
    jsx: ["KeyValue"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root", "item", "pair", "key", "value", "icon"],
    base: {
        root: {
            "--kv-border-color": "token(colors.headerBorder)",
            "--kv-border": `${borderPxToRem(1)} solid var(--kv-border-color)`,
            "--kv-background-color": "token(colors.background)",
            "--kv-hover-background-color": "token(colors.activeBg)",
            "border": "1px solid var(--kv-border-color)",
            "backgroundColor": "var(--kv-background-color)",
            "borderRadius": "5px",
            "display": "flex",
            "flexWrap": "wrap",
        },
        item: {
            "display": "inline-flex",
            "boxSizing": "border-box",
            "padding": "10px",
            "alignItems": "center",
            "gap": "10px",
            "border": "none",
            "background": "none",

            "&:is(button):hover": {
                background: "var(--kv-hover-background-color)",
            },
        },
        pair: {
            display: "flex",
            flexDirection: "column",
            gap: "3px",
        },
        key: {
            fontSize: fontPxToRem(22),
            color: "{colors.sub}",
        },
        value: {
            fontSize: fontPxToRem(29),
        },
        // no styles of its own, the slot only exists to give the icon wrapper a selectable class
        icon: {},
    },
    variants: {
        notFirstRow: {
            true: {
                item: {
                    borderTop: "var(--kv-border)",
                },
            },
        },
        notFirstCol: {
            true: {
                item: {
                    borderLeft: "var(--kv-border)",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { keyValueRecipe };
