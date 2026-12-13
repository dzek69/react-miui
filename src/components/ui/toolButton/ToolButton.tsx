import React, { forwardRef } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import { cx } from "../../../styled-system/css";
import { toolbutton as toolButtonRecipe } from "../../../styled-system/recipes";
import { useRipple } from "../../../utils/useRipple";

type Props = React.ComponentPropsWithoutRef<"button"> & {
    inline?: boolean | undefined;
    variant?: "secondary" | "secondaryOnLight" | undefined;
};

// slot class is deterministic (`className` in ToolButton.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-toolbutton__root",
};

/**
 * Small buttons for toolbars
 */
const ToolButton = forwardRef<HTMLButtonElement, Props>((props, ref) => {
    const { children, onPointerDown, onKeyDown, inline, variant, className, ...rest } = props;
    const innerRef = useForwardedRef(ref);
    const ripple = useRipple({ ref: innerRef, onPointerDown, onKeyDown });

    const classes = toolButtonRecipe({
        ...(inline ? { inline } : {}),
        ...(variant ? { variant } : {}),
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

ToolButton.displayName = "ToolButton";
ToolButton.toString = () => SELECTORS.root;

export {
    ToolButton,
};
export type { Props as ToolButtonProps };
