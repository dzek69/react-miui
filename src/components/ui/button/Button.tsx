import React, { forwardRef } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import { cx } from "../../../styled-system/css";
import { button as buttonRecipe } from "../../../styled-system/recipes";
import { useRipple } from "../../../utils/useRipple";

type Props = React.ComponentPropsWithoutRef<"button"> & {
    inline?: boolean;
    outline?: boolean;
};

// slot class is deterministic (`className` in Button.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-button__root",
};

/**
 * Call-to-action button.
 */
const Button = forwardRef<HTMLButtonElement, Props>((props, ref) => {
    const { children, onPointerDown, onKeyDown, inline, outline, className, ...rest } = props;
    const innerRef = useForwardedRef(ref);
    const ripple = useRipple({ ref: innerRef, onPointerDown, onKeyDown });

    const classes = buttonRecipe({
        ...(inline ? { inline } : {}),
        ...(outline ? { outline } : {}),
    });

    return (
        // defaults to `type="button"` — a bare <button> submits its form, which is almost never
        // what is wanted; `rest` is spread after, so passing `type="submit"` still wins
        <button
            type={"button"}
            ref={innerRef}
            className={cx(classes.root, className)}
            onPointerDown={ripple.onPointerDown}
            onKeyDown={ripple.onKeyDown}
            {...rest}
        >
            {children}
            {ripple.ripples}
        </button>
    );
});

Button.displayName = "Button";
Button.toString = () => SELECTORS.root;

export {
    Button,
};
export type { Props as ButtonProps };
