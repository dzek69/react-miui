import type { SlotRecipeConfig } from "@pandacss/dev";

// slot class is deterministic: `${className}__${slot}`; needed for the sibling selector below
const ROOT = ".rm-card__root";

// 1:1 port of Card.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const cardRecipe = {
    className: "rm-card",
    // lets a consumer's panda extract this recipe's css when it sees <Card> in their code
    jsx: ["Card"],
    // the `variant` variant is applied at runtime inside the library, never as a jsx prop
    // in consumer code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root"],
    base: {
        // TODO pxToRem etc
        root: {
            background: "{colors.background}",
            borderRadius: "5px",
            display: "flex",
            flexDirection: "column",

            // stacked cards get separated
            [`${ROOT} + &`]: {
                marginTop: "23px",
            },
        },
    },
    variants: {
        variant: {
            margin: {
                root: {
                    marginLeft: "23px",
                    marginRight: "23px",
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { cardRecipe };
