import type { SlotRecipeConfig } from "@pandacss/dev";

import { rippleHostStyles } from "../../../utils/useRipple.panda";

// 1:1 port of Pad.styled.ts + Button.styled.ts + Middle.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const directionPadRecipe = {
    className: "rm-directionpad",
    // lets a consumer's panda extract this recipe's css when it sees <DirectionPad> in their code
    jsx: ["DirectionPad"],
    staticCss: ["*"],
    slots: ["root", "line", "button", "dot", "middle"],
    base: {
        root: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "150px",
            borderRadius: "666px",
            width: "150px",
            border: "1px solid #aaa",
            background: "{colors.background}",
        },
        line: {
            display: "flex",
        },
        button: {
            ...rippleHostStyles,

            height: "50px",
            width: "50px",
            margin: "0",
            borderRadius: "666px",
            border: "none",
            display: "block",
            background: "none",
        },
        dot: {
            display: "block",
            width: "4px",
            height: "4px",
            borderRadius: "666px",
            background: "{colors.text3}",
            margin: "auto",
        },
        middle: {
            ...rippleHostStyles,

            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0",
            height: "50px",
            width: "50px",
            border: "1px solid #999",
            boxSizing: "border-box",
            borderRadius: "666px",
            background: "none",
            textAlign: "center",
        },
    },
} satisfies SlotRecipeConfig;

export { directionPadRecipe };
