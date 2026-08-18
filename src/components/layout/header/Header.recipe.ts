import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, pxToRem } from "../../../theme";

// stitches could only reach the sub-parts through descendant selectors; with slots the
// position-dependent styles sit directly on the slot they belong to
const beforeAfterTopBottom = {
    padding: "7px 0",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const beforeAfterLeftRight = {
    ...beforeAfterTopBottom,
    padding: "0 7px",
    flexDirection: "column",
};

const rootTopBottom = {
    padding: "0 16.666px",
    minHeight: pxToRem(45),
};

const rootLeftRight = {
    padding: "16.666px 0",
    minWidth: pxToRem(45),
    flexDirection: "column",
};

const contentsLeftRight = {
    flexDirection: "column",
    alignItems: "center",
};

// 1:1 port of Header.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const headerRecipe = {
    className: "rm-header",
    // lets a consumer's panda extract this recipe's css when it sees <Header> in their code
    jsx: ["Header"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root", "contents", "before", "after", "equalActions"],
    base: {
        root: {
            "--border-color": "token(colors.headerBorder)",
            "--background-color": "token(colors.headerBg)",
            "backgroundClip": "padding-box",
            "background": "var(--background-color)",
            "display": "flex",
            "alignItems": "stretch",
            "fontSize": pxToRem(15),
            "fontWeight": "bold",
            "boxSizing": "border-box",
            "color": "{colors.headerText}",
            "gap": dimensionsPxToRem(50),
        },
        contents: {
            flex: 1,
            display: "flex",
            alignItems: "center",
        },
        before: {
            display: "flex",
        },
        after: {
            display: "flex",
        },
    },
    variants: {
        variant: {
            toolbar: {
                root: {
                    "--border-color": "token(colors.toolbarBorder)",
                    "--background-color": "token(colors.toolbarBg)",
                },
            },
            colored: {
                root: {
                    "--border-color": "var(--custom-header-color)",
                    "--background-color": "var(--custom-header-color)",
                    "color": "var(--custom-text-color)",
                },
            },
        },
        position: {
            top: {
                root: { borderBottom: "0.37px solid var(--border-color)", ...rootTopBottom },
                before: beforeAfterTopBottom,
                after: beforeAfterTopBottom,
                equalActions: { margin: `${dimensionsPxToRem(56)} 0` },
            },
            bottom: {
                root: { borderTop: "0.37px solid var(--border-color)", order: 2, ...rootTopBottom },
                before: beforeAfterTopBottom,
                after: beforeAfterTopBottom,
                equalActions: { margin: `${dimensionsPxToRem(56)} 0` },
            },
            left: {
                root: { borderRight: "0.37px solid var(--border-color)", ...rootLeftRight },
                contents: contentsLeftRight,
                before: beforeAfterLeftRight,
                after: beforeAfterLeftRight,
                equalActions: { margin: `0 ${dimensionsPxToRem(56)}` },
            },
            right: {
                root: { borderLeft: "0.37px solid var(--border-color)", order: 2, ...rootLeftRight },
                contents: contentsLeftRight,
                before: beforeAfterLeftRight,
                after: beforeAfterLeftRight,
                equalActions: { margin: `0 ${dimensionsPxToRem(56)}` },
            },
        },
        center: {
            true: {
                contents: { justifyContent: "center" },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { headerRecipe };
