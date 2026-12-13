import type { SlotRecipeConfig } from "@pandacss/dev";

// 1:1 port of the stitches `Loader`, which was a bare `Div` (a stitches element needs at least one
// rule to get a class, so it carried a dummy variable). The size and the spinner image are runtime
// values and are set inline by the component.
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const loaderRecipe = {
    className: "rm-loader",
    // lets a consumer's panda extract this recipe's css when it sees <Loader> in their code
    jsx: ["Loader"],
    staticCss: ["*"],
    slots: ["root"],
    base: {
        root: {
            display: "block",
        },
    },
} satisfies SlotRecipeConfig;

export { loaderRecipe };
