import React, { forwardRef } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import { cx } from "../../../styled-system/css";
import { pop as popRecipe } from "../../../styled-system/recipes";
import { useRipple } from "../../../utils/useRipple";

// slot classes are deterministic (`className` in Pop.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    listItem: ".rm-pop__listItem",
    button: ".rm-pop__button",
    icon: ".rm-pop__icon",
};

interface Props {
    icon?: React.ReactElement;
    forceEmptyIcon?: boolean;
    onClick: () => void;
    className?: string;
    children: React.ReactNode;
}

const PopOption = forwardRef<HTMLLIElement, Props>((props, ref) => {
    const buttonRef = useForwardedRef<HTMLButtonElement | null>(null);
    const ripple = useRipple({ ref: buttonRef });

    const classes = popRecipe();

    const ic = props.icon
        ? <div className={classes.icon}>{props.icon}</div>
        : ((props.forceEmptyIcon ?? true) ? <span className={classes.fakeIcon} /> : null);

    return (
        <li ref={ref} className={cx(classes.listItem, props.className)}>
            <button
                type={"button"}
                ref={buttonRef}
                onClick={props.onClick}
                onPointerDown={ripple.onPointerDown}
                onKeyDown={ripple.onKeyDown}
            >
                {ic}{props.children}
                {ripple.ripples}
            </button>
        </li>
    );
});

PopOption.displayName = "PopOption";
PopOption.toString = () => SELECTORS.listItem;

const PopOptionButtonSelector = SELECTORS.button;
const PopOptionIconSelector = SELECTORS.icon;

export { PopOption, PopOptionButtonSelector, PopOptionIconSelector };
