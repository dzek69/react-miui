import type { Preset } from "@pandacss/dev";

import { checkboxRecipe } from "./components/form/Checkbox.recipe";
import { choiceRecipe } from "./components/form/choice/Choice.recipe";
import { colorPickerRecipe } from "./components/form/ColorPicker.recipe";
import { inputRecipe } from "./components/form/input/Input.recipe";
import { labelRecipe } from "./components/form/Label.recipe";
import { selectRecipe } from "./components/form/Select.recipe";
import { textAreaRecipe } from "./components/form/textarea/TextArea.recipe";
import { timePickerRecipe } from "./components/form/timepicker/TimePicker.recipe";
import { toggleRecipe } from "./components/form/Toggle.recipe";
import { cardRecipe } from "./components/layout/card/Card.recipe";
import { darkTheme, theme } from "./theme";

// During the stitches -> panda migration the stitches theme stays the single source of truth;
// tokens are derived from it so both systems emit identical values.
const colors = Object.fromEntries(Object.entries(theme.colors).map(([name, token]) => {
    // the cast makes TS think every token has a dark override; runtime-wise it may not
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    const dark = darkTheme.colors[name as keyof typeof darkTheme.colors]?.value;
    return [name, { value: dark ? { base: token.value, _dark: dark } : token.value }];
}));

/**
 * Panda CSS preset for apps that run panda themselves.
 *
 * Usage (consumer's panda.config.ts):
 * ```ts
 * import reactMiuiPreset from "react-miui/panda-preset";
 *
 * export default defineConfig({
 *     presets: ["@pandacss/preset-base", reactMiuiPreset],
 *     jsxFramework: "react", // required for <Toggle>/<Input> usage tracking
 *     // ...
 * });
 * ```
 *
 * Panda then emits the react-miui recipes' css itself, so `react-miui/panda.css` is not
 * needed. Recipes carry `staticCss: ["*"]` — their variants are runtime-driven inside the
 * library and can't be statically extracted from consumer code, so all of them are always
 * generated.
 */
const reactMiuiPreset = {
    name: "react-miui",
    theme: {
        extend: {
            semanticTokens: {
                colors,
            },
            slotRecipes: {
                toggle: toggleRecipe,
                input: inputRecipe,
                textarea: textAreaRecipe,
                select: selectRecipe,
                timepicker: timePickerRecipe,
                checkbox: checkboxRecipe,
                choice: choiceRecipe,
                colorpicker: colorPickerRecipe,
                label: labelRecipe,
                card: cardRecipe,
            },
        },
    },
    conditions: {
        extend: {
            dark: `.${darkTheme.className} &`,
        },
    },
} satisfies Preset;

export { reactMiuiPreset };
// panda presets are conventionally default-exported (`presets: [reactMiuiPreset]` after a default import)
// eslint-disable-next-line import/no-default-export
export default reactMiuiPreset;
