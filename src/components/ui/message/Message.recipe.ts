import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, pxToRem } from "../../../theme";

// 1:1 port of Message.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const messageRecipe = {
    className: "rm-message",
    // lets a consumer's panda extract this recipe's css when it sees <Message> in their code
    jsx: ["Message"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            borderStyle: "solid",
            borderColor: "{colors.border}",
            borderWidth: 0,
            borderTopWidth: pxToRem(1),
            borderBottomWidth: pxToRem(1),
            padding: `${dimensionsPxToRem(47)} ${dimensionsPxToRem(83)}`,
            fontWeight: 500,
            lineHeight: 1.25,
        },
    },
    variants: {
        variant: {
            box: {
                root: {
                    borderLeftWidth: pxToRem(1),
                    borderRightWidth: pxToRem(1),
                    margin: pxToRem(12),
                },
            },
            stretch: {
                root: {},
            },
        },
        type: {
            warning: {
                root: {
                    backgroundColor: "{colors.yellow3}",
                    borderColor: "{colors.yellow1}",
                    color: "{colors.yellow2}",
                },
            },
            error: {
                root: {
                    backgroundColor: "{colors.pinky3}",
                    borderColor: "{colors.pinky1}",
                    color: "{colors.pinky2}",
                },
            },
            info: {
                root: {
                    backgroundColor: "{colors.blue3}",
                    borderColor: "{colors.blue2}",
                    color: "{colors.blue1}",
                },
            },
            tip: {
                root: {},
            },
        },
    },
} satisfies SlotRecipeConfig;

export { messageRecipe };
