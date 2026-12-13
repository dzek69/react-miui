import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem, pxToRem } from "../../../theme";

// 1:1 port of Tooltip.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const tooltipRecipe = {
    className: "rm-tooltip",
    // lets a consumer's panda extract this recipe's css when it sees <Tooltip> in their code
    jsx: ["Tooltip"],
    // the content is portalled and its classes are applied inside the library, so consumer-side
    // panda can't statically extract anything — force generating it all
    staticCss: ["*"],
    slots: ["content", "arrow"],
    base: {
        content: {
            "zIndex": 10,
            "background": "{colors.text2}",
            "color": "{colors.background}",
            "padding": `${dimensionsPxToRem(18)} ${dimensionsPxToRem(36)}`,
            "borderRadius": dimensionsPxToRem(12),
            "fontSize": fontPxToRem(24),
            "lineHeight": 1.3,
            "maxWidth": pxToRem(280),
            "boxShadow": `0 ${pxToRem(2)} ${pxToRem(8)} rgba(0, 0, 0, 0.18)`,
            "userSelect": "none",
            "transformOrigin": "var(--radix-tooltip-content-transform-origin)",
            "animation": "miuiTooltipFadeIn 120ms ease-out",

            "&[data-state=\"closed\"]": {
                animationDirection: "reverse",
            },
        },
        arrow: {
            fill: "{colors.text2}",
        },
    },
} satisfies SlotRecipeConfig;

export { tooltipRecipe };
