import type { SlotRecipeConfig } from "@pandacss/dev";

import { dimensionsPxToRem, fontPxToRem, pxToRem } from "../../../theme";

const PADDING = pxToRem(20);
const NEGATIVE_PADDING = pxToRem(-20);

// 1:1 port of Modal.styled.ts
//
// The `overlay` and `container` animations are declared as keyframes in the panda preset
// (`miuiModalOverlay`, `miuiModalContainer`) — panda has no runtime `keyframes()`.
//
// `removeTop` / `removeBottom` replace the `css` prop that `Modal` used to inject into
// `Modal.RemovePadding` children to pull the first/last one over the container's padding.
//
// plain object (not defineSlotRecipe) with a type-only import, so the compiled file
// carries no runtime dependency on @pandacss/dev
const modalRecipe = {
    className: "rm-modal",
    // lets a consumer's panda extract this recipe's css when it sees <Modal> in their code
    jsx: ["Modal"],
    // the variants are applied at runtime inside the library, never as jsx props in consumer
    // code, so consumer-side panda can't statically extract them — force generating them
    staticCss: ["*"],
    slots: ["overlay", "container", "removePadding", "title"],
    base: {
        overlay: {
            "position": "fixed",
            "zIndex": 4,
            "top": 0,
            "bottom": 0,
            "left": 0,
            "right": 0,
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "animation": "miuiModalOverlay 300ms",
            "animationFillMode": "forwards",
            "backdropFilter": "blur(5px)",

            "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
                background: "color-mix(in srgb, {colors.background} 30%, transparent)",
            },
        },
        container: {
            "background": "{colors.modalBg}",
            "borderRadius": dimensionsPxToRem(12),
            "maxWidth": pxToRem(333),
            "maxHeight": "100%",
            "width": "calc(100% - 30px)",
            "padding": PADDING,
            "position": "relative",
            "boxSizing": "border-box",
            "overflowY": "auto",
            "overscrollBehavior": "contain",
            "animation": "miuiModalContainer 300ms",
            "animationFillMode": "forwards",

            // The dialog uses tabindex=-1 to be programmatically focusable for initial focus
            // fallback (when there is no focusable child). Hide the outline since it's only
            // there as a focus target, not a user-visible affordance.
            "&:focus": {
                outline: "none",
            },

            "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
                opacity: 1,
                transform: "none",
            },
        },
        removePadding: {
            marginLeft: NEGATIVE_PADDING,
            marginRight: NEGATIVE_PADDING,
        },
        title: {
            fontSize: fontPxToRem(40),
            textAlign: "center",
            color: "{colors.text3}",
            margin: `${dimensionsPxToRem(90)} 0`,
            fontWeight: "inherit",
        },
    },
    variants: {
        position: {
            bottom: {
                overlay: {
                    alignItems: "flex-end",
                    paddingBottom: dimensionsPxToRem(24),
                },
            },
        },
        // TODO this is very not rwd, it should be a media query
        full: {
            true: {
                container: {
                    width: "calc(100vw - 30px)",
                    maxWidth: dimensionsPxToRem(1000),
                },
            },
        },
        isClosing: {
            true: {
                overlay: {
                    animationDirection: "reverse",
                },
                container: {
                    animationDirection: "reverse",
                },
            },
        },
        removeTop: {
            true: {
                removePadding: {
                    marginTop: NEGATIVE_PADDING,
                },
            },
        },
        removeBottom: {
            true: {
                removePadding: {
                    marginBottom: NEGATIVE_PADDING,
                },
            },
        },
    },
} satisfies SlotRecipeConfig;

export { modalRecipe, NEGATIVE_PADDING };
