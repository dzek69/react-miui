import React, { forwardRef } from "react";

import { cx } from "../../styled-system/css";
import { label as labelRecipe } from "../../styled-system/recipes";

type LabelProps = {
    className?: string;
    label?: React.ReactNode;
    variant?: "big";
    children: React.ReactNode;
};

// slot classes are deterministic (`className` in Label.recipe.ts), which keeps
// the selector exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-label__root",
    text: ".rm-label__text",
};

const Label = forwardRef<HTMLLabelElement, LabelProps>((props, ref) => {
    const { label, variant, children, className, ...rest } = props;

    const classes = labelRecipe(variant ? { variant } : {});

    const labelElement = label
        ? (
            <div className={classes.text}>
                {label}
            </div>
        )
        : null;

    return (
        <label {...rest} className={cx(classes.root, className)} ref={ref}>
            {labelElement}
            {children}
        </label>
    );
});

Label.displayName = "Label";
Label.toString = () => SELECTORS.root;

const LabelTextSelector = SELECTORS.text;

export { Label, LabelTextSelector };
export type { LabelProps };
