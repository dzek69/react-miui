import React, { forwardRef, useCallback, useId, useState } from "react";

import { cx } from "../../../styled-system/css";
import { textarea as textAreaRecipe } from "../../../styled-system/recipes";

interface Props {
    children?: never;
    error?: boolean;
    label?: string;
    /**
     * When `true` (default), the label stays anchored to the top of the textarea.
     * When `false`, the label sits inside the textarea like a placeholder and floats up
     * on focus or when the textarea has a value.
     */
    pinnedLabel?: boolean;
}

type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & Props;

// slot classes are deterministic (`className` in TextArea.recipe.ts), which keeps
// the selector exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-textarea__root",
    textarea: ".rm-textarea__textarea",
    label: ".rm-textarea__label",
};

// eslint-disable-next-line max-lines-per-function
const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(({
    children,
    className,
    onFocus, onBlur, onChange,
    error,
    label,
    pinnedLabel = true,
    placeholder,
    id,
    ...props
}, ref) => {
    const [focused, setFocused] = useState(false);
    const [internalHasValue, setInternalHasValue] = useState(() => {
        return Boolean(props.value ?? props.defaultValue);
    });
    const isControlled = props.value !== undefined;
    const hasValue = isControlled ? Boolean(props.value) : internalHasValue;

    const generatedInputId = useId();
    const inputId = id ?? (label ? generatedInputId : undefined);

    const handleFocus = useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
        setFocused(true);
        onFocus?.(e);
    }, [onFocus]);

    const handleBlur = useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
        setFocused(false);
        onBlur?.(e);
    }, [onBlur]);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (!isControlled) {
            setInternalHasValue(Boolean(e.currentTarget.value));
        }
        onChange?.(e);
    }, [isControlled, onChange]);

    const floating = Boolean(label) && (pinnedLabel || focused || hasValue);
    const showPlaceholder = !label || floating;
    const effectivePlaceholder = showPlaceholder ? placeholder : undefined;

    const classes = textAreaRecipe({
        disabled: Boolean(props.disabled),
        readOnly: Boolean(props.readOnly),
        focused,
        error: Boolean(error),
        floating,
    });

    const labelElem = label
        ? (
            <label
                className={classes.label}
                htmlFor={inputId}
            >
                {label}
            </label>
        )
        : null;

    return (
        <div className={cx(classes.root, className)}>
            {labelElem}
            <textarea
                {...props}
                ref={ref}
                className={classes.textarea}
                id={inputId}
                placeholder={effectivePlaceholder}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                data-error={Boolean(error)}
            />
        </div>
    );
});

TextArea.displayName = "TextArea";
TextArea.toString = () => SELECTORS.root;

const TextAreaWrapperSelector = SELECTORS.root;
const TextAreaTextAreaSelector = SELECTORS.textarea;
const TextAreaLabelSelector = SELECTORS.label;

export {
    TextArea,
    TextAreaWrapperSelector,
    TextAreaTextAreaSelector,
    TextAreaLabelSelector,
};
export type { TextAreaProps };
