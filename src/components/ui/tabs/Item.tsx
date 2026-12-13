import React, { useCallback } from "react";

import type { ObjectValue } from "../../../types/form";

import { cx } from "../../../styled-system/css";
import { selector as selectorRecipe } from "../../../styled-system/recipes";

type ItemProps = {
    value: ObjectValue;
    onClick: (value: string) => void;
    active: boolean;
};

// slot classes are deterministic (`className` in Selector.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const ITEM_SELECTOR = ".rm-selector__item";

const Item = (props: ItemProps): React.ReactElement => {
    const { onClick, value } = props;

    const handleClick = useCallback(() => {
        onClick(value.value);
    }, [onClick, value.value]);

    const classes = selectorRecipe(props.active ? { active: true } : {});

    return (
        <button
            className={cx(classes.item)}
            onClick={handleClick}
            type={"button"}
            data-active={props.active}
        >
            {props.value.label}
        </button>
    );
};

Item.displayName = "Item";
Item.toString = () => ITEM_SELECTOR;

export { Item, type ItemProps };
