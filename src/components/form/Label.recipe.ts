import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem } from "../../theme";

// slot class is deterministic: `${className}__${slot}`; needed for the sibling selector
// below and for the public `LabelTextSelector` export
const ROOT = ".rm-label__root";

// 1:1 port of Label.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const labelRecipe = {
    className: "rm-label",
    // lets a consumer's panda extract this recipe's css when it sees <Label> in their code
    jsx: ["Label"],
    // the `variant` variant is applied at runtime inside the library, never as a jsx prop
    // in consumer code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root", "text"],
    base: {
        root: {
            // stacked labels get separated; the first one stays inline, as before
            [`${ROOT} + &`]: {
                marginTop: dimensionsPxToRem(23),
                display: "block",
            },
        },
        text: {
            fontSize: fontPxToRem(28),
            marginBottom: dimensionsPxToRem(24),
            color: "{colors.sub}",
        },
    },
    variants: {
        variant: {
            big: {
                text: {
                    fontSize: fontPxToRem(34),
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { labelRecipe };
