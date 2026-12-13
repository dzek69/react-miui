import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem } from "../../../theme";

// 1:1 port of Stats.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const statsRecipe = {
    className: "rm-stats",
    // lets a consumer's panda extract this recipe's css when it sees <Stats> in their code
    jsx: ["Stats"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root", "item", "separator", "label", "value"],
    base: {
        root: {
            "--stats-border": "1px solid {colors.border}",
            "--stats-bg": "color-mix(in srgb, {colors.text} 5%, transparent)",
            "--stats-value-color": "{colors.text2}",
            "--stats-label-color": "{colors.sub}",

            "display": "flex",
            "width": "100%",
            "padding": dimensionsPxToRem(60),
            "margin": "0",
            "borderTop": "var(--stats-border)",
            "background": "var(--stats-bg)",
            "backgroundClip": "padding-box",
            "listStyleType": "none",
        },
        item: {
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            textAlign: "center",
            gap: dimensionsPxToRem(20),
        },
        separator: {
            borderLeft: "var(--stats-border)",
        },
        label: {
            display: "block",
            color: "var(--stats-label-color)",
            fontSize: fontPxToRem(22),
        },
        value: {
            display: "block",
            color: "var(--stats-value-color)",
            fontSize: fontPxToRem(30),
        },
    },
    variants: {
        variant: {
            auto: {
                root: {},
            },
            light: {
                root: {
                    "--stats-border": "1px solid rgba(255, 255, 255, .15)",
                    "--stats-bg": "rgba(255, 255, 255, .05)",
                    "--stats-value-color": "rgba(255, 255, 255, .9)",
                    "--stats-label-color": "rgba(255, 255, 255, .61)",
                },
            },
            dark: {
                root: {
                    "--stats-border": "1px solid rgba(0, 0, 0, .15)",
                    "--stats-bg": "rgba(0, 0, 0, .05)",
                    "--stats-value-color": "rgba(0, 0, 0, .9)",
                    "--stats-label-color": "rgba(0, 0, 0, .61)",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { statsRecipe };
