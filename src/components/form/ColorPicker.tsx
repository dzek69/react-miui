import React, { forwardRef, useCallback } from "react";

import { cx } from "../../styled-system/css";
import { colorpicker as colorPickerRecipe } from "../../styled-system/recipes";
import { contrastColor } from "../utils/colors";

type InputProps = React.ComponentProps<"input">;

type DisplayStyle = React.CSSProperties & { "--selected-color"?: string | undefined };

type ColorPickerProps = Omit<InputProps, "className" | "type" | "value">
    & {
        className?: string;
        variant?: "pill";
        children?: never;
        error?: boolean;
        label?: string;
        value?: string;
    };

// slot classes are deterministic (`className` in ColorPicker.recipe.ts), which keeps
// the selector exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-colorpicker__root",
    display: ".rm-colorpicker__display",
};

/**
 * ColorPicker component that uses native color input but with custom styling
 */
const ColorPicker = forwardRef<HTMLInputElement, ColorPickerProps>(({
    error,
    className,
    variant,
    label,
    value = "transparent",
    children, // just extract children, so they are not passed down to the input
    onChange,
    ...inputProps
}, ref) => {
    const classes = colorPickerRecipe(variant ? { variant } : {});

    // both depend on the picked value, so they can only be set inline
    const style: DisplayStyle = {
        "--selected-color": value,
        ...(value.startsWith("#") ? { color: contrastColor(value) } : {}),
    };

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (inputProps.readOnly) {
            return;
        }
        onChange?.(e);
    }, [inputProps.readOnly, onChange]);

    return (
        <label className={cx(classes.root, className)} data-error={error}>
            <input
                type={"color"}
                value={value}
                onChange={handleChange}
                ref={ref}
                {...inputProps}
            />
            <div className={classes.display} style={style}>
                {label}
            </div>
        </label>
    );
});

ColorPicker.displayName = "ColorPicker";
ColorPicker.toString = () => SELECTORS.root;

const ColorPickerColorDisplaySelector = SELECTORS.display;

export { ColorPicker, ColorPickerColorDisplaySelector };
export type { ColorPickerProps };
