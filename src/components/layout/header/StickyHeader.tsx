import React, { forwardRef } from "react";

import type { Position } from "./StickyHeaderContent";

import { cx } from "../../../styled-system/css";
import { stickyheader as stickyHeaderRecipe } from "../../../styled-system/recipes";
import { fnWithProps } from "../../../types/fnWithProps";
import { Header } from "./Header";
import { Content } from "./StickyHeaderContent";

const err = new TypeError("StickyHeader needs two children - Header and StickyHeader.Content");

// slot classes are deterministic (`className` in StickyHeader.recipe.ts), which keeps the
// selector exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-stickyheader__root",
};

interface Props {
    /**
     * Position of the header
     */
    position?: Position;
    /**
     * Additional class name
     */
    className?: string;
    /**
     * If you need to pass custom children for some reason and you are sure that you are doing it right - use this prop
     * to disable children type check.
     */
    __dangerouslyDisableChildrenGuard?: boolean;
    children: React.ReactNode;
}

const StickyHeader = fnWithProps(forwardRef<HTMLDivElement, Props>((props, ref) => { // eslint-disable-line react/display-name
    const { children: _children, position = "top", className, __dangerouslyDisableChildrenGuard, ...rest } = props;

    const classes = stickyHeaderRecipe({ position });
    const rootClassName = cx(classes.root, className);

    if (__dangerouslyDisableChildrenGuard) {
        return (
            <div ref={ref} {...rest} className={rootClassName}>
                {_children}
            </div>
        );
    }

    const children = React.Children.toArray(_children);

    // eslint-disable-next-line @typescript-eslint/no-magic-numbers
    if (children.length !== 2) {
        throw err;
    }

    let header = children.find(c => typeof c === "object" && "type" in c && c.type === Header),
        content = children.find(c => typeof c === "object" && "type" in c && c.type === Content);

    if (!header || !content) {
        throw err;
    }

    header = header as never; // @TODO find a better way to silence TS on cloneElement

    content = content as never;

    return (
        <div ref={ref} {...rest} className={rootClassName}>
            {React.cloneElement(header, { position })}
            {React.cloneElement(content, { position })}
        </div>
    );
}), {
    displayName: "StickyHeader",
    Content,
    /**
     * @deprecated use StickyHeader.toString() instead
     */
    selectors: {
        /**
         * @deprecated use StickyHeader.toString() instead
         */
        root: SELECTORS.root,
    },
    toString: () => SELECTORS.root,
});

export {
    StickyHeader,
};

export type { Props as StickyHeaderProps };
