import React, { forwardRef } from "react";

import type { ListItemProps } from "./Item";

import { cx } from "../../../styled-system/css";
import { listheader as listHeaderRecipe } from "../../../styled-system/recipes";
import { Item } from "./Item";

type HeaderProps = Omit<ListItemProps, "selected"> & {
    as?: string;
};

// slot classes are deterministic (`className` in the recipes), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-listheader__root",
    content: ".rm-listheader__content",
};

/**
 * Use this to render a header within a `List`.
 * Use `as` prop to define which tag to use.
 */
const Header = forwardRef<HTMLLIElement, HeaderProps>(({ as, inset, className, children, ...props }, ref) => {
    // a header renders as a list item, so its own rules have to beat the item recipe's — see
    // the `&&` specificity bump in Header.recipe.ts
    const classes = listHeaderRecipe(inset ? { inset } : {});

    const Tag = (as ?? "div") as "div";

    return (
        <Item
            {...props}
            {...(inset === undefined ? {} : { inset })}
            className={cx(classes.root, className)}
            ref={ref}
        >
            <Tag className={classes.content}>{children}</Tag>
        </Item>
    );
});

Header.displayName = "List.Header";
Header.toString = () => SELECTORS.root;

const ListHeaderContentSelector = SELECTORS.content;

export { Header, ListHeaderContentSelector };
export type { HeaderProps };
