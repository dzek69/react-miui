import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of StickyHeader.styled.ts — the stitches version declared `position` on both the
// wrapper and the content, with empty definitions for the sides that need no styles
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const stickyHeaderRecipe = {
    className: "rm-stickyheader",
    // lets a consumer's panda extract this recipe's css when it sees <StickyHeader> in their code
    jsx: ["StickyHeader"],
    // the `position` variant is applied at runtime inside the library, never as a jsx prop
    // in consumer code, so consumer-side panda can't statically extract it — force generating it
    staticCss: ["*"],
    slots: ["root", "content"],
    base: {
        root: {
            height: "100%",
            display: "flex",
            flexDirection: "column",
        },
        content: {
            flex: 1,
            overflow: "auto",
        },
    },
    variants: {
        position: {
            top: {},
            bottom: {
                content: { order: 1 },
            },
            left: {
                root: { flexDirection: "row" },
            },
            right: {
                root: { flexDirection: "row" },
                content: { order: 1 },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { stickyHeaderRecipe };
