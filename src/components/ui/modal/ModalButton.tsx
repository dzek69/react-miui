import React, { forwardRef } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import { cx } from "../../../styled-system/css";
import { modalbuttons as modalButtonsRecipe } from "../../../styled-system/recipes";
import { useRipple } from "../../../utils/useRipple";

type ModalButtonProps = React.ComponentPropsWithoutRef<"button"> & {
    variant?: "main" | undefined;
};

// slot class is deterministic (`className` in ModalButtons.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const ModalButtonSelector = ".rm-modalbuttons__button";

const ModalButton = forwardRef<HTMLButtonElement, ModalButtonProps>((props, ref) => {
    const { children, onPointerDown, onKeyDown, variant, className, ...rest } = props;
    const innerRef = useForwardedRef(ref);
    const ripple = useRipple({ ref: innerRef, onPointerDown, onKeyDown });

    const classes = modalButtonsRecipe(variant ? { variant } : {});

    return (
        // defaults to `type="button"` — a bare <button> submits its form, which is almost never
        // what is wanted; `rest` is spread after, so passing `type="submit"` still wins
        <button
            type={"button"}
            ref={innerRef}
            className={cx(classes.button, className)}
            onPointerDown={ripple.onPointerDown}
            onKeyDown={ripple.onKeyDown}
            {...rest}
        >
            {children}
            {ripple.ripples}
        </button>
    );
});

ModalButton.displayName = "ModalButtons.Button";
ModalButton.toString = () => ModalButtonSelector;

export { ModalButton };
export type { ModalButtonProps };
