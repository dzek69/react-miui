import type { SlotRecipeConfig } from "@pandacss/dev";

import { pxToRem } from "../../../theme";

// 1:1 port of the styled definitions that used to live in Section.tsx, SectionContainer.tsx
// and SearchContainer.tsx
//
// The stitches `px`/`py` utils expanded to the physical paddingLeft/Right and paddingTop/Bottom;
// panda's own `px`/`py` shorthands map to the logical paddingInline/paddingBlock instead, so the
// longhands are spelled out here to keep the behaviour identical in RTL too.
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const sectionRecipe = {
    className: "rm-section",
    // lets a consumer's panda extract this recipe's css when it sees <Section> in their code
    jsx: ["Section", "SectionContainer", "SearchContainer"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root", "container", "search"],
    base: {
        root: {
            background: "{colors.background}",
        },
        container: {
            background: "{colors.toolbarBg}",
            flex: 1,
            minHeight: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 23,
        },
        search: {
            margin: 12,
        },
    },
    variants: {
        vertical: {
            true: {
                root: {
                    paddingTop: pxToRem(23),
                    paddingBottom: pxToRem(23),
                },
            },
        },
        horizontal: {
            true: {
                root: {
                    paddingLeft: pxToRem(23),
                    paddingRight: pxToRem(23),
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { sectionRecipe };
