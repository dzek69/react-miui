import React, { forwardRef, useCallback } from "react";

import { cx } from "../../styled-system/css";
import { checkbox as checkboxRecipe } from "../../styled-system/recipes";
import { Checkmark } from "../icons/Checkmark";

type InputProps = React.ComponentProps<"input">;

type CustomPropertyStyle = React.CSSProperties & { "--color"?: string | undefined };

type CheckboxProps = Omit<InputProps, "className"> & {
    className?: string;
    /**
     * @deprecated use --color css variable instead
     */
    color?: string;
    children: React.ReactNode;
    error?: boolean;
};

// slot classes are deterministic (`className` in Checkbox.recipe.ts), which keeps
// the selector exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-checkbox__root",
    checkmark: ".rm-checkbox__checkmark",
    text: ".rm-checkbox__text",
};

/**
 * Checkbox component
 */
const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({
    color, error, name, onChange, children, className, ...inputProps
}, ref) => {
    const classes = checkboxRecipe();

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = useCallback((e) => {
        if (inputProps.readOnly) {
            // eslint-disable-next-line no-param-reassign
            e.currentTarget.checked = !e.currentTarget.checked;
            return;
        }
        onChange?.(e);
    }, [inputProps.readOnly, onChange]);

    // the deprecated `color` prop feeds the same custom property the recipe reads
    const colorStyle: CustomPropertyStyle = { "--color": color };
    const checkmarkStyle = color ? colorStyle : undefined;

    return (
        <label className={cx(classes.root, className)}>
            <input
                type={"checkbox"}
                name={name}
                onChange={handleChange}
                data-error={error}
                ref={ref}
                {...inputProps}
            />
            <div className={classes.checkmark} style={checkmarkStyle}><Checkmark /></div>
            <span className={classes.text}>{children}</span>
        </label>
    );
});

Checkbox.displayName = "Checkbox";
Checkbox.toString = () => SELECTORS.root;

const CheckboxCheckmarkWrapperSelector = SELECTORS.checkmark;
const CheckboxTextLabelSelector = SELECTORS.text;

export { Checkbox, CheckboxCheckmarkWrapperSelector, CheckboxTextLabelSelector };
export type { CheckboxProps };
