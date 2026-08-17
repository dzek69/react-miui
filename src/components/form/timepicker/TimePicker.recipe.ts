import type { SlotRecipeConfig } from "@pandacss/dev";

import { borderPxToRem, dimensionsPxToRem, fontPxToRem } from "../../../theme";

const ITEM_HEIGHT_PX = 200;
const VISIBLE_ITEMS = 5;
const WHEEL_MAX_WIDTH_PX = 360;

// 1:1 port of TimePicker.css.ts + TimePicker.styled.ts
// the wrapper/container/label/suffix around the text field come from the `input` recipe,
// same as before the panda migration (they were Input.styled.ts components)
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const timePickerRecipe = {
    className: "rm-timepicker",
    // lets a consumer's panda extract this recipe's css when it sees <TimePicker> in their code
    jsx: ["TimePicker"],
    // this recipe has no variants, but the slots are applied at runtime inside the library,
    // so consumer-side panda can't statically extract them — force generating everything
    staticCss: ["*"],
    slots: [
        "timeInput",
        "suffixButton",
        "wheelsContainer",
        "wheelWrapper",
        "wheelViewport",
        "wheelPadder",
        "wheelItem",
        "wheelHighlight",
        "wheelSeparator",
        "wheelFocusRing",
    ],
    base: {
        timeInput: {
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "0.05em",
            caretColor: "{colors.mainColor}",
        },
        suffixButton: {
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "background": "none",
            "border": "none",
            "padding": dimensionsPxToRem(24),
            "margin": `0 -${dimensionsPxToRem(24)}`,
            "cursor": "pointer",
            "color": "{colors.text}",

            "&:disabled": {
                cursor: "not-allowed",
                opacity: 0.5,
            },
        },
        wheelsContainer: {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            // small gap so three wheels + separators still fit a phone-width modal
            gap: dimensionsPxToRem(12),
            position: "relative",
            width: "100%",
        },
        wheelWrapper: {
            // wheels share whatever the modal leaves them (never wider than WHEEL_MAX_WIDTH_PX),
            // so the seconds variant fits instead of overflowing
            position: "relative",
            display: "flex",
            flex: "1 1 0",
            minWidth: 0,
            maxWidth: dimensionsPxToRem(WHEEL_MAX_WIDTH_PX),
        },
        wheelViewport: {
            "position": "relative",
            "height": dimensionsPxToRem(ITEM_HEIGHT_PX * VISIBLE_ITEMS),
            "width": "100%",
            "overflowY": "scroll",
            "scrollSnapType": "y mandatory",
            "scrollbarWidth": "none",
            "WebkitMaskImage":
                "linear-gradient(to bottom, transparent 0%, transparent 10%, black 45%,"
                + " black 55%, transparent 90%, transparent 100%)",
            "maskImage":
                "linear-gradient(to bottom, transparent 0%, transparent 10%, black 45%,"
                + " black 55%, transparent 90%, transparent 100%)",
            "overscrollBehavior": "contain",

            "&::-webkit-scrollbar": {
                display: "none",
            },
            "&:focus": {
                outline: "none",
            },
        },
        wheelPadder: {
            height: dimensionsPxToRem(ITEM_HEIGHT_PX * 2),
        },
        wheelItem: {
            height: dimensionsPxToRem(ITEM_HEIGHT_PX),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scrollSnapAlign: "center",
            // deliberately not `scroll-snap-stop: always` — that forces a flick to stop at the
            // very next item, which kills touch momentum (the wheel has to coast across items)
            scrollSnapStop: "normal",
            fontSize: fontPxToRem(80),
            fontVariantNumeric: "tabular-nums",
            color: "{colors.text}",
            userSelect: "none",
            fontWeight: 500,
        },
        wheelHighlight: {
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: dimensionsPxToRem(ITEM_HEIGHT_PX),
            transform: "translateY(-50%)",
            pointerEvents: "none",
            borderTop: "1px solid {colors.border}",
            borderBottom: "1px solid {colors.border}",
        },
        wheelSeparator: {
            fontSize: fontPxToRem(80),
            color: "{colors.text}",
            fontWeight: 500,
            userSelect: "none",
            pointerEvents: "none",
        },
        wheelFocusRing: {
            "position": "absolute",
            "top": "50%",
            "left": 0,
            "right": 0,
            "height": dimensionsPxToRem(ITEM_HEIGHT_PX),
            "transform": "translateY(-50%)",
            "pointerEvents": "none",
            "border": `${borderPxToRem(2)} solid transparent`,
            "borderRadius": dimensionsPxToRem(16),
            "boxSizing": "border-box",
            "transition": "border-color 0.15s",

            // slot classes are deterministic, so the sibling viewport can be named directly
            ".rm-timepicker__wheelViewport:focus-visible + &": {
                borderColor: "{colors.focusColor}",
            },
        },
    },
} satisfies SlotRecipeConfig;

export {
    timePickerRecipe,
    ITEM_HEIGHT_PX,
    VISIBLE_ITEMS,
};
