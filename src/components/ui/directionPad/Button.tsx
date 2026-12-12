import React, { forwardRef } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import { directionpad as directionPadRecipe } from "../../../styled-system/recipes";
import { useRipple } from "../../../utils/useRipple";

type PadButtonProps = {
    onClick?: (() => void) | undefined;
};

// slot classes are deterministic (`className` in Pad.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    button: ".rm-directionpad__button",
    dot: ".rm-directionpad__dot",
};

const PadButton = forwardRef<HTMLButtonElement, PadButtonProps>((props, ref) => {
    const innerRef = useForwardedRef(ref);
    const ripple = useRipple({ ref: innerRef, fromCenter: true });
    const classes = directionPadRecipe();

    return (
        <button
            type={"button"}
            {...props}
            ref={innerRef}
            className={classes.button}
            onPointerDown={ripple.onPointerDown}
            onKeyDown={ripple.onKeyDown}
        >
            <span className={classes.dot} />
            {ripple.ripples}
        </button>
    );
});

PadButton.displayName = "PadButton";
PadButton.toString = () => SELECTORS.button;

const PadButtonDotSelector = SELECTORS.dot;

export { PadButton, PadButtonDotSelector };
export type { PadButtonProps };
