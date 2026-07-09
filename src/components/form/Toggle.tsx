import React, { forwardRef, useCallback } from "react";

import type { ChangeEvent } from "react";

import { cx } from "../../styled-system/css";
import { toggle } from "../../styled-system/recipes";

type ToggleProps = {
    className?: string;
    onChange: (newValue: boolean) => void;
    onContextMenu?: React.MouseEventHandler;
    /**
     * If the toggle is in an undetermined state (value is null),
     * clicking it will change the value to this.
     */
    undeterminedClickValue?: boolean;
    /**
     * If true, the toggle is disabled and cannot be interacted with.
     */
    disabled?: boolean;
    value: boolean | null;
};

// slot classes are deterministic (`className` in Toggle.recipe.ts), which keeps
// the selector exports plain strings instead of runtime-generated hashes
const ROOT_SELECTOR = ".rm-toggle__root";
const CONTROL_SELECTOR = ".rm-toggle__control";

const Toggle = forwardRef<HTMLInputElement, ToggleProps>((props, ref) => {
    const { onChange, onContextMenu, undeterminedClickValue, disabled, value, className } = props;

    const classes = toggle({ disabled: Boolean(disabled) });

    const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        if (value == null) {
            if (typeof undeterminedClickValue === "boolean") {
                onChange(undeterminedClickValue);
            }
            return;
        }
        onChange(e.target.checked);
    }, [onChange, value, undeterminedClickValue]);

    return (
        <label
            className={cx(classes.root, className)}
            onContextMenu={onContextMenu}
        >
            <input
                type={"checkbox"}
                checked={Boolean(value)}
                data-undetermined={value == null}
                readOnly={value == null}
                disabled={disabled}
                onChange={handleChange}
                ref={ref}
            />
            <div className={classes.control} />
        </label>
    );
});

Toggle.displayName = "Toggle";
Toggle.toString = () => ROOT_SELECTOR;

const ToggleStyledToggleSelector = CONTROL_SELECTOR;

export { Toggle, ToggleStyledToggleSelector };
export type { ToggleProps };
