import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of Drawer.styled.ts
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const drawerRecipe = {
    className: "rm-drawer",
    // lets a consumer's panda extract this recipe's css when it sees <Drawer> in their code
    jsx: ["Drawer"],
    staticCss: ["*"],
    slots: ["root", "tint", "content"],
    base: {
        root: {
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "{colors.background}",
            zIndex: 1,
            transition: "transform 300ms",
            overflow: "auto",
        },
        tint: {
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "{colors.text}",
            opacity: 0,
            transition: "opacity 300ms",
            zIndex: 0,
        },
        content: {
            height: "100%",
        },
    },
} satisfies SlotRecipeConfig;

export { drawerRecipe };
