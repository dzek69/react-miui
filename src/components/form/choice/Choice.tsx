import React, { forwardRef } from "react";

import type { ObjectValue, Value } from "../../../types/form";

import { cx } from "../../../styled-system/css";
import { choice as choiceRecipe } from "../../../styled-system/recipes";
import { toObjectValue } from "../../../utils/index";
import { ChoiceItem } from "./ChoiceItem";

type ChoiceProps = Omit<React.ComponentPropsWithoutRef<"div">, "onChange"> & {
    values: Array<Value<string>>;
    value: string;
    name: string;
    onChange: (value: Exclude<Value<string>, ObjectValue>) => void;
    wide?: boolean;
    unaligned?: boolean;
};

// slot classes are deterministic (`className` in Choice.recipe.ts), which keeps
// the selector exports plain strings instead of runtime-generated hashes
const ROOT_SELECTOR = ".rm-choice__root";

// @TODO handle disabled / readonly!

const Choice = forwardRef<HTMLDivElement, ChoiceProps>(({

    value, values, name, onChange, className, wide, unaligned,
    ...props
}, ref) => {
    const classes = choiceRecipe({ wide: Boolean(wide), unaligned: Boolean(unaligned) });

    const opts = values.map(option => {
        const opt = toObjectValue(option);
        return (
            <ChoiceItem
                key={opt.value}
                name={name}
                value={opt}
                onChange={onChange}
                active={value === opt.value}
            />
        );
    });

    return (
        <div {...props} className={cx(classes.root, className)} ref={ref}>
            {opts}
        </div>
    );
});

Choice.displayName = "Choice";
Choice.toString = () => ROOT_SELECTOR;

const ChoiceItemSelector = ChoiceItem.toString();

export { Choice, ChoiceItemSelector };

export type {
    ChoiceProps,
};
