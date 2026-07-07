import React, { forwardRef, useCallback, useEffect, useId, useState } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import { useNativeValidity } from "../../utils";
import {
    StyledLabel,
    StyledPrefix,
    StyledSelect,
    StyledSelectContainer,
    StyledSelectWrapper,
    StyledSuffix,
} from "./Select.styled";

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

    const prefixElem = prefix ? <StyledPrefix>{prefix}</StyledPrefix> : null;
    const suffixElem = suffix ? <StyledSuffix>{suffix}</StyledSuffix> : null;

    const labelElem = label
        ? (
            <StyledLabel
                htmlFor={selectId}
                floating={floating}
                error={validity.finalError}
            >
                {label}
            </StyledLabel>
        )
        : null;

    return (
        <StyledSelectWrapper
            className={className}
            focused={focused}
            disabled={Boolean(props.disabled)}
            error={validity.finalError}
        >
            {prefixElem}
            <StyledSelectContainer>
                {labelElem}
                <StyledSelect
                    {...props}
                    ref={selectRef}
                    id={selectId}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onInvalid={validity.onInvalid}
                    data-error={validity.finalError}
                >
                    {children}
                </StyledSelect>
            </StyledSelectContainer>
            {suffixElem}
        </StyledSelectWrapper>
    );
});

Select.displayName = "Select";
Select.toString = () => StyledSelectWrapper.toString();

const SelectContainerSelector = StyledSelectContainer.toString();
const SelectLabelSelector = StyledLabel.toString();
const SelectSelectSelector = StyledSelect.toString();
const SelectPrefixSelector = StyledPrefix.toString();
const SelectSuffixSelector = StyledSuffix.toString();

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
