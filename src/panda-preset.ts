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
import { headerRecipe } from "./components/layout/header/Header.recipe";
import { headerIconActionRecipe } from "./components/layout/header/HeaderIconAction.recipe";
import { stickyHeaderRecipe } from "./components/layout/header/StickyHeader.recipe";
import { listHeaderRecipe } from "./components/layout/list/Header.recipe";
import { listItemRecipe } from "./components/layout/list/Item.recipe";
import { listLabelRecipe } from "./components/layout/list/Label.recipe";
import { listRecipe } from "./components/layout/list/List.recipe";
import { listValueRecipe } from "./components/layout/list/Value.recipe";
import { sectionRecipe } from "./components/layout/section/Section.recipe";
import { tableRecipe } from "./components/layout/table/Table.recipe";
import { actionRecipe } from "./components/ui/action/Action.recipe";
import { equalActionsRecipe } from "./components/ui/action/EqualActions.recipe";
import { buttonRecipe } from "./components/ui/button/Button.recipe";
import { directionPadRecipe } from "./components/ui/directionPad/Pad.recipe";
import { drawerRecipe } from "./components/ui/drawer/Drawer.recipe";
import { keyValueRecipe } from "./components/ui/keyValue/KeyValue.recipe";
import { lineRecipe } from "./components/ui/line/Line.recipe";
import { fullLoaderRecipe } from "./components/ui/loader/FullLoader.recipe";
import { loaderRecipe } from "./components/ui/loader/Loader.recipe";
import { popLoaderRecipe } from "./components/ui/loader/PopLoader.recipe";
import { messageRecipe } from "./components/ui/message/Message.recipe";
import { modalRecipe } from "./components/ui/modal/Modal.recipe";
import { modalButtonsRecipe } from "./components/ui/modal/ModalButtons.recipe";
import { popRecipe } from "./components/ui/pop/Pop.recipe";
import { progressRecipe } from "./components/ui/progress/Progress.recipe";
import { statsRecipe } from "./components/ui/stats/Stats.recipe";
import { selectorRecipe } from "./components/ui/tabs/Selector.recipe";
import { toolButtonRecipe } from "./components/ui/toolButton/ToolButton.recipe";
import { tooltipRecipe } from "./components/ui/tooltip/Tooltip.recipe";
import { gapRecipe } from "./components/utils/Gap.recipe";
import { spacerRecipe } from "./components/utils/Spacer.recipe";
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
            // panda has no runtime `keyframes()` like stitches — shared animations are declared here
            keyframes: {
                miuiRipple: {
                    "0%": { transform: "scale(0)", opacity: "0.35" },
                    "100%": { transform: "scale(1)", opacity: "0" },
                },
                // the tokens are full colors, not channel lists, so `rgba(<token>, a)` is not a valid color
                miuiModalOverlay: {
                    from: { background: "color-mix(in srgb, {colors.background} 0%, transparent)" },
                    to: { background: "color-mix(in srgb, {colors.background} 30%, transparent)" },
                },
                miuiTooltipFadeIn: {
                    from: { opacity: "0", transform: "scale(0.96)" },
                    to: { opacity: "1", transform: "scale(1)" },
                },
                miuiNudgeRight: {
                    "0%, 100%": { transform: "translateX(0)" },
                    "50%": { transform: "translateX(3px)" },
                },
                miuiNudgeLeft: {
                    "0%, 100%": { transform: "translateX(0)" },
                    "50%": { transform: "translateX(-3px)" },
                },
                miuiModalContainer: {
                    from: { transform: "translateY(30px)", opacity: "0" },
                    to: { transform: "translateY(0)", opacity: "1" },
                },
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
                header: headerRecipe,
                headericonaction: headerIconActionRecipe,
                stickyheader: stickyHeaderRecipe,
                list: listRecipe,
                listitem: listItemRecipe,
                listheader: listHeaderRecipe,
                listlabel: listLabelRecipe,
                listvalue: listValueRecipe,
                section: sectionRecipe,
                table: tableRecipe,
                button: buttonRecipe,
                action: actionRecipe,
                equalactions: equalActionsRecipe,
                directionpad: directionPadRecipe,
                drawer: drawerRecipe,
                keyvalue: keyValueRecipe,
                line: lineRecipe,
                fullloader: fullLoaderRecipe,
                poploader: popLoaderRecipe,
                message: messageRecipe,
                modal: modalRecipe,
                modalbuttons: modalButtonsRecipe,
                pop: popRecipe,
                progress: progressRecipe,
                stats: statsRecipe,
                selector: selectorRecipe,
                toolbutton: toolButtonRecipe,
                tooltip: tooltipRecipe,
                loader: loaderRecipe,
                gap: gapRecipe,
                spacer: spacerRecipe,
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
