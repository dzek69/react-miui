import type { SlotRecipeConfig } from "@pandacss/dev";

// slot classes are deterministic: `${className}__${slot}`; needed for the sibling selectors
// below and for the public `CheckboxCheckmarkWrapperSelector` / `CheckboxTextLabelSelector` exports
const CHECKMARK = ".rm-checkbox__checkmark";
const TEXT = ".rm-checkbox__text";

// 1:1 port of Checkbox.styled.ts
// the sibling rules below deliberately keep the original element-less form (`:checked + &`,
// not `input:checked + &`): they all have equal specificity, so which one wins is decided by
// source order, exactly as it was under stitches
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const checkboxRecipe = {
    className: "rm-checkbox",
    // lets a consumer's panda extract this recipe's css when it sees <Checkbox> in their code
    jsx: ["Checkbox"],
    // this recipe has no variants, but the slots are applied at runtime inside the library,
    // so consumer-side panda can't statically extract them — force generating everything
    staticCss: ["*"],
    slots: ["root", "checkmark", "text"],
    base: {
        root: {
            "--color": "token(colors.mainColor)",

            "& input": {
                width: 0,
                height: 0,
                transform: "scale(0)",
                margin: 0,
                verticalAlign: "middle",

                [`&:focus-visible + ${CHECKMARK}`]: {
                    boxShadow: "0 0 5px black",
                },

                [`& + ${CHECKMARK} + ${TEXT}:not(:empty)`]: {
                    marginLeft: "0.75em",
                },
            },
        },
        checkmark: {
            "borderRadius": "100px",
            "background": "none",
            "border": "1px solid {colors.inactiveBg}",
            "width": "18px",
            "height": "18px",
            "display": "inline-flex",
            "justifyContent": "center",
            "alignItems": "center",
            "verticalAlign": "middle",
            "boxSizing": "border-box",

            "& svg": {
                display: "none",
                width: "9px",
                height: "9px",
                color: "white", // must be actually white
            },

            [`& + ${TEXT}`]: {
                verticalAlign: "middle",
            },

            ":checked + &": {
                "borderWidth": 0,
                "color": "var(--color)",
                "background": "currentColor",
                "& svg": {
                    display: "inline-block",
                },
            },

            ":disabled + &": {
                background: "{colors.activeBg}",
            },

            // higher specificity than the plain `:disabled` rule above, so it wins for a
            // checked+disabled box regardless of source order
            ":checked:disabled + &": {
                background: "{colors.inactiveDarkBg}",
            },

            "[data-error=true] + &": {
                borderColor: "{colors.pinky2}",
            },

            // the three text-color rules have equal specificity, so the last one wins for an
            // input matching several states — keep them flat and in this order (panda emits
            // rules that only nest deeper as a separate, later batch, which would flip it)
            [`:disabled + & + ${TEXT}`]: {
                color: "{colors.inputDisabledText}",
            },

            [`[readonly] + & + ${TEXT}`]: {
                color: "{colors.inputDisabledText}",
            },

            [`[data-error=true] + & + ${TEXT}`]: {
                color: "{colors.red1}",
            },
        },
        // no styles of its own — it only exists as a selector target for the rules above
        text: {},
    },
} satisfies SlotRecipeConfig;

export { checkboxRecipe };
