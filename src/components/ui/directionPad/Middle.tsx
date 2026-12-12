import React, { forwardRef } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import { directionpad as directionPadRecipe } from "../../../styled-system/recipes";
import { useRipple } from "../../../utils/useRipple";

type PadMiddleProps = {
    label?: string | undefined;
    onClick?: (() => void) | undefined;
};

// slot class is deterministic (`className` in Pad.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    middle: ".rm-directionpad__middle",
};

const PadMiddle = forwardRef<HTMLButtonElement, PadMiddleProps>((props, ref) => {
    const innerRef = useForwardedRef(ref);
    const ripple = useRipple({ ref: innerRef, fromCenter: true });
    const classes = directionPadRecipe();

    return (
        <button
            type={"button"}
            onClick={props.onClick}
            ref={innerRef}
            className={classes.middle}
            onPointerDown={ripple.onPointerDown}
            onKeyDown={ripple.onKeyDown}
        >
            {props.label}
            {ripple.ripples}
        </button>
    );
});

PadMiddle.displayName = "PadMiddle";
PadMiddle.toString = () => SELECTORS.middle;

export { PadMiddle };
export type { PadMiddleProps };
