import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { list as listRecipe } from "../../../styled-system/recipes";
import { fnWithProps } from "../../../types/fnWithProps";
import { Header } from "./Header";
import { Item, ListItemInnerContainerClassNameSelector } from "./Item";

type ListProps = React.ComponentPropsWithoutRef<"ul"> & {
    inset?: boolean;
};

// slot class is deterministic (`className` in List.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-list__root",
};

/**
 * Component for rendering menu lists.
 *
 * It has two subcomponents:
 * - `Item`: for rendering list items
 * - `Header`: for rendering list headers
 *
 * List has one variant: `inset`, which removes the margin from the list. If used it will be automatically applied to
 * all children.
 *
 * See `Item` and `Header` for more information about their usage.
 */
const ListBase = forwardRef<HTMLUListElement, ListProps>((props, ref) => {
    const { inset, className, children, ...rest } = props;

    const classes = listRecipe(inset ? { inset } : {});

    const chld = React.Children.map(children, (child) => {
        if (child && typeof child === "object" && "type" in child && (child.type === Item || child.type === Header)) {
            return React.cloneElement(child, {
                inset,
            });
        }
        return child;
    });

    return (
        <ul {...rest} className={cx(classes.root, className)} ref={ref}>{chld}</ul>
    );
});
ListBase.displayName = "List";

const List = fnWithProps(ListBase, { // it will keep displayName
    Header,
    Item,
});
List.toString = () => SELECTORS.root;

export { List, ListItemInnerContainerClassNameSelector };
export type { ListProps };
