import React, { forwardRef, useCallback, useEffect, useId, useState } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import { cx } from "../../styled-system/css";
import { select as selectRecipe } from "../../styled-system/recipes";
import { useNativeValidity } from "../../utils";

interface CustomProps {
    error?: boolean;
    label?: string;
    prefix?: React.ReactNode;
    suffix?: React.ReactNode;
    /**
     * When `true` (default), the label stays anchored to the top of the select.
     * When `false`, the label sits inside the select like a placeholder and floats up
     * on focus or when the select has a non-empty value.
     */
    pinnedLabel?: boolean;
}

type SelectProps = Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "prefix"> & CustomProps;

// slot classes are deterministic (`className` in Select.recipe.ts), which keeps
// the selector exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-select__root",
    container: ".rm-select__container",
    select: ".rm-select__select",
    label: ".rm-select__label",
    prefix: ".rm-select__prefix",
    suffix: ".rm-select__suffix",
};

const hasNonEmptyValue = (value: SelectProps["value"]): boolean => {
    if (Array.isArray(value)) {
        return value.length > 0;
    }
    return Boolean(value);
};

/**
 * Select component.
 */
// eslint-disable-next-line max-lines-per-function,max-statements
const Select = forwardRef<HTMLSelectElement, SelectProps>(({
    className, children,
    onFocus, onBlur, onChange,
    error,
    label,
    prefix, suffix,
    pinnedLabel = true,
    id,
    ...props
}, ref) => {
    const selectRef = useForwardedRef(ref);
    const [focused, setFocused] = useState(false);
    const [internalHasValue, setInternalHasValue] = useState(() => {
        return hasNonEmptyValue(props.value ?? props.defaultValue);
    });
    const isControlled = props.value !== undefined;
    const hasValue = isControlled ? hasNonEmptyValue(props.value) : internalHasValue;

    const validity = useNativeValidity<HTMLSelectElement>(error);

    const generatedSelectId = useId();
    const selectId = id ?? (label ? generatedSelectId : undefined);

    useEffect(() => {
        // an uncontrolled select defaults to its first option, which props alone can't reveal
        if (!isControlled) {
            setInternalHasValue(Boolean(selectRef.current.value));
        }
    }, [isControlled, children, selectRef]);

    const handleFocus = useCallback((e: React.FocusEvent<HTMLSelectElement>) => {
        setFocused(true);
        onFocus?.(e);
    }, [onFocus]);

    const handleBlur = useCallback((e: React.FocusEvent<HTMLSelectElement>) => {
        setFocused(false);
        validity.onBlur(e);
        onBlur?.(e);
    }, [onBlur, validity]);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        if (!isControlled) {
            setInternalHasValue(Boolean(e.currentTarget.value));
        }
        validity.onChange(e);
        onChange?.(e);
    }, [isControlled, onChange, validity]);

    const floating = Boolean(label) && (pinnedLabel || focused || hasValue);

    const classes = selectRecipe({
        disabled: Boolean(props.disabled),
        focused,
        error: validity.finalError,
        floating,
    });

    const prefixElem = prefix ? <div className={classes.prefix}>{prefix}</div> : null;
    const suffixElem = suffix ? <div className={classes.suffix}>{suffix}</div> : null;

    const labelElem = label
        ? (
            <label
                className={classes.label}
                htmlFor={selectId}
            >
                {label}
            </label>
        )
        : null;

    return (
        <div className={cx(classes.root, className)}>
            {prefixElem}
            <div className={classes.container}>
                {labelElem}
                <select
                    {...props}
                    ref={selectRef}
                    className={classes.select}
                    id={selectId}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onInvalid={validity.onInvalid}
                    data-error={validity.finalError}
                >
                    {children}
                </select>
            </div>
            {suffixElem}
        </div>
    );
});

Select.displayName = "Select";
Select.toString = () => SELECTORS.root;

const SelectContainerSelector = SELECTORS.container;
const SelectLabelSelector = SELECTORS.label;
const SelectSelectSelector = SELECTORS.select;
const SelectPrefixSelector = SELECTORS.prefix;
const SelectSuffixSelector = SELECTORS.suffix;

export {
    Select,
    SelectContainerSelector,
    SelectSelectSelector,
    SelectLabelSelector,
    SelectPrefixSelector,
    SelectSuffixSelector,
};

export type {
    SelectProps,
    CustomProps as SelectCustomProps,
};
