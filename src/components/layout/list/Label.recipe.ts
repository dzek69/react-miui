import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem } from "../../../theme";

const SUB_FONT_PX = 27;
const SUB_MARGIN_RATIO = 3;

// 1:1 port of the `StyledLabel` / `SubLabel` definitions that used to live in Label.tsx
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const listLabelRecipe = {
    className: "rm-listlabel",
    // lets a consumer's panda extract this recipe's css when it sees <Label> in their code
    jsx: ["Label"],
    staticCss: ["*"],
    slots: ["root", "sub"],
    base: {
        root: {

            padding: `${dimensionsPxToRem(54)} 0`,
        },
        sub: {
            fontSize: fontPxToRem(SUB_FONT_PX),
            color: "{colors.sub}",
            marginTop: fontPxToRem(SUB_FONT_PX / SUB_MARGIN_RATIO),
        },
    },
} satisfies SlotRecipeConfig;

export { listLabelRecipe };
