import React, { useCallback } from "react";

import type { ObjectValue, Value } from "../../../types/form";

import { cx } from "../../../styled-system/css";
import { choice as choiceRecipe } from "../../../styled-system/recipes";

interface Props<T extends string> {
    name: string;
    value: ObjectValue;
    onChange: (value: Exclude<Value<T>, ObjectValue>) => void;
    active: boolean;
    className?: string;
}

// slot class is deterministic (`className` in Choice.recipe.ts), which keeps
// the `ChoiceItemSelector` export a plain string instead of a runtime-generated hash
const ITEM_SELECTOR = ".rm-choice__item";

const ChoiceItem = <T extends string>(props: Props<T>): ReturnType<React.FC<Props<T>>> => {
    const { onChange } = props;
    const classes = choiceRecipe();

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.currentTarget.value as Exclude<Value<T>, ObjectValue>);
    }, [onChange]);

    return (
        <label key={props.value.value} tabIndex={0} className={cx(classes.item, props.className)}>
            <input
                type={"radio"}
                name={props.name}
                value={props.value.value}
                checked={props.active}
                onChange={handleChange}
            />
            <span>{props.value.label}</span>
        </label>
    );
};

ChoiceItem.toString = () => ITEM_SELECTOR;

export { ChoiceItem };
