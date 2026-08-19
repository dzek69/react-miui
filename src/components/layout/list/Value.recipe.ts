import type { SlotRecipeConfig } from "@pandacss/dev";

import { fontPxToRem } from "../../../theme";

// 1:1 port of the `Value` styled definition that used to live in Value.tsx
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const listValueRecipe = {
    className: "rm-listvalue",
    // lets a consumer's panda extract this recipe's css when it sees <Value> in their code
    jsx: ["Value"],
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            color: "{colors.icon}",

            fontSize: fontPxToRem(26),
            display: "flex",
            justifyContent: "flex-end",
            flex: 1,
        },
    },
} satisfies SlotRecipeConfig;

export { listValueRecipe };
