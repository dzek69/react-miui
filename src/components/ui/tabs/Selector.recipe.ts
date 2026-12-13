import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem } from "../../../theme";

// 1:1 port of Selector.styled.ts and Item.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const selectorRecipe = {
    className: "rm-selector",
    // lets a consumer's panda extract this recipe's css when it sees <Selector> in their code
    jsx: ["Selector"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root", "wrapper", "arrow", "item"],
    base: {
        root: {
            "--selector-text": "token(colors.selectorText)",
            "--selector-active": "token(colors.selectorActive)",

            "display": "flex",
            "flex": 1,
            "justifyContent": "center",
            "gap": dimensionsPxToRem(114),
        },
        wrapper: {
            position: "relative",
            display: "flex",
            flex: 1,
            overflow: "hidden",
        },
        arrow: {
            position: "absolute",
            top: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            pointerEvents: "none",
            fontSize: fontPxToRem(29),
            color: "var(--selector-text)",
            opacity: 0,
            transition: "opacity 0.2s ease",
        },
        item: {
            border: "none",
            padding: 0,
            fontSize: fontPxToRem(29),
            color: "var(--selector-text)",
            background: "none",
            whiteSpace: "nowrap",
            flexShrink: 0,
        },
    },
    variants: {
        multiLine: {
            true: {
                root: {
                    flexWrap: "wrap",
                    rowGap: dimensionsPxToRem(60),
                },
            },
            false: {
                root: {
                    "flexWrap": "nowrap",
                    "overflowX": "auto",
                    "scrollbarWidth": "none",
                    "justifyContent": "flex-start",
                    "paddingRight": dimensionsPxToRem(60),
                    "&::-webkit-scrollbar": {
                        display: "none",
                    },
                },
            },
        },
        side: {
            right: {
                arrow: {
                    right: 0,
                    paddingRight: dimensionsPxToRem(12),
                    animation: "miuiNudgeRight 1.5s ease-in-out 0.5s 2",
                },
            },
            left: {
                arrow: {
                    left: 0,
                    paddingLeft: dimensionsPxToRem(12),
                    animation: "miuiNudgeLeft 1.5s ease-in-out 0.5s 2",
                },
            },
        },
        visible: {
            true: {
                arrow: {
                    opacity: 0.65,
                },
            },
        },
        active: {
            true: {
                item: {
                    color: "var(--selector-active)",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { selectorRecipe };
