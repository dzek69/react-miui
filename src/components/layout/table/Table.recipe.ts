import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of Table.styled.ts — stitches let a selector key start with `>`, panda needs the
// explicit `&`
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const tableRecipe = {
    className: "rm-table",
    // lets a consumer's panda extract this recipe's css when it sees <Table> in their code
    jsx: ["Table"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            "borderSpacing": "10px",
            "borderCollapse": "collapse",

            "& > * > tr > *": {
                textAlign: "left",
                padding: "0.75em 0.5em",
                borderBottom: "1px solid {colors.border}",
            },

            "& > thead > tr:last-child > *": {
                borderBottom: "2px solid {colors.border}",
                boxShadow: "0 4px 10px -10px rgba(0, 0, 0, 0.6)",
            },
        },
    },
    variants: {
        striped: {
            true: {
                root: {
                    "& > tbody > tr:nth-child(even) > *": {
                        background: "{colors.tableStripedBg}",
                    },
                },
            },
        },
        centered: {
            true: {
                root: {
                    marginLeft: "auto",
                    marginRight: "auto",
                },
            },
        },
        wide: {
            true: {
                root: { width: "100%" },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { tableRecipe };
