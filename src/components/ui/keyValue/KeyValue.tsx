import React, { forwardRef } from "react";

import type { ReactElement } from "react";

import { cx } from "../../../styled-system/css";
import { keyvalue as keyValueRecipe } from "../../../styled-system/recipes";

type KeyValueProps = {
    items: Array<{ key?: React.ReactNode; value?: React.ReactNode; icon?: React.ReactNode; onClick?: () => void }>;
    cols?: number;
    valueFirst?: boolean;
    className?: string;
};

const DEFAULT_COLS = 2;

// slot classes are deterministic (`className` in KeyValue.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-keyvalue__root",
    item: ".rm-keyvalue__item",
    pair: ".rm-keyvalue__pair",
    key: ".rm-keyvalue__key",
    value: ".rm-keyvalue__value",
    icon: ".rm-keyvalue__icon",
};

const itemClass = (isFirstRow: boolean, isFirstCol: boolean) => {
    return keyValueRecipe({
        ...(isFirstRow ? {} : { notFirstRow: true }),
        ...(isFirstCol ? {} : { notFirstCol: true }),
    }).item;
};

const KeyValue = forwardRef<HTMLDivElement, KeyValueProps>((props, ref) => {
    const cols = props.cols ?? DEFAULT_COLS;
    const classes = keyValueRecipe();

    const items: ReactElement[] = props.items.map((value, key) => {
        // eslint-disable-next-line @typescript-eslint/no-magic-numbers
        const width = `${100 / cols}%`;
        const style = { width };

        const isFirstRow = key < cols;
        const isFirstCol = (key % cols) === 0;

        const kvKey = value.key != null ? <div className={classes.key}>{value.key}</div> : null;
        const kvValue = value.value != null ? <div className={classes.value}>{value.value}</div> : null;

        const keyValue = (
            <div className={classes.pair}>
                {props.valueFirst ? kvValue : kvKey}{!props.valueFirst ? kvValue : kvKey}
            </div>
        );
        const icon = value.icon != null ? <div className={classes.icon}>{value.icon}</div> : null;

        const className = itemClass(isFirstRow, isFirstCol);
        // a bare <button> submits its form, so the clickable variant is an explicit `type="button"`
        return value.onClick
            ? (
                // eslint-disable-next-line react/no-array-index-key
                <button key={key} type={"button"} style={style} className={className} onClick={value.onClick}>
                    {icon}{keyValue}
                </button>
            )
            // eslint-disable-next-line react/no-array-index-key
            : <div key={key} style={style} className={className}>{icon}{keyValue}</div>;
    });

    const rest = items.length % cols;
    const missingItems = rest ? cols - rest : 0;
    if (missingItems) {
        // eslint-disable-next-line @typescript-eslint/no-magic-numbers
        const width = `${(100 / cols) * (missingItems)}%`;
        const style = { width };

        const firstRow = items.length < cols;
        const firstCol = (items.length % cols) === 0;

        items.push(
            <div key={"extra"} style={style} className={itemClass(firstRow, firstCol)} />,
        );
    }

    return (
        <div className={cx(classes.root, props.className)} ref={ref}>
            {items}
        </div>
    );
});

KeyValue.displayName = "KeyValue";
KeyValue.toString = () => SELECTORS.root;

const KeyValueItemSelector = SELECTORS.item;
const KeyValuePairSelector = SELECTORS.pair;
const KeyValueKeySelector = SELECTORS.key;
const KeyValueValueSelector = SELECTORS.value;
const KeyValueIconSelector = SELECTORS.icon;

export {
    KeyValue,
    KeyValueItemSelector,
    KeyValuePairSelector,
    KeyValueKeySelector,
    KeyValueValueSelector,
    KeyValueIconSelector,
};
export type { KeyValueProps };
