import React, { forwardRef } from "react";

import type { ReactNode } from "react";

import { cx } from "../../../styled-system/css";
import { header as headerRecipe } from "../../../styled-system/recipes";
import { Action } from "../../ui/action/Action";
import { EqualActions } from "../../ui/action/EqualActions";

interface Props {
    /**
     * Should the main content (children) be centered?
     */
    center?: boolean;
    /**
     * Styling variant.
     */
    variant?: "toolbar" | "colored";
    /**
     * This indicates just how the borders are drawn and how content is aligned, not the actual position on the screen.
     * To set up position on the screen, you need to properly style the parent element.
     */
    position?: "top" | "left" | "right" | "bottom"; // @TODO disallow left/right if not inside StickyHeader?
    /**
     * Content to be displayed before the main content.
     */
    before?: ReactNode;
    /**
     * Content to be displayed after the main content.
     */
    after?: ReactNode;
}

type HeaderProps = React.ComponentPropsWithoutRef<"div"> & Props;

// slot classes are deterministic (`className` in Header.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-header__root",
    contents: ".rm-header__contents",
    before: ".rm-header__before",
    after: ".rm-header__after",
};

/**
 * General purpose header component.
 * It has the main section, `before` and `after` sections.
 * The main section is left-aligned by default, but it can be centered with `center` prop.
 * `before` and `after` sections are usually used for actions.
 */
const Header = forwardRef<HTMLDivElement, HeaderProps>((props, ref) => {
    const {
        position = "top",
        center, variant,
        before: _before, after: _after,
        children, className,
        ...rest
    } = props;

    const classes = headerRecipe({ position, ...(center ? { center } : {}), ...(variant ? { variant } : {}) });

    const chld = React.Children.toArray(props.children);
    const justActions = chld.every(c => {
        return c && typeof c === "object" && "type" in c && c.type === Action;
    });

    let contents = children;
    if (justActions) {
        const mode = position === "top" || position === "bottom" ? "horizontal" : "vertical";
        // stitches reached the wrapper with a descendant selector; the slot class goes straight on it
        contents = <EqualActions mode={mode} className={classes.equalActions}>{contents}</EqualActions>;
    }

    let before: ReactNode;
    if (props.before != null) {
        before = <div className={classes.before}>{props.before}</div>;
    }

    let after: ReactNode;
    if (props.after != null) {
        after = <div className={classes.after}>{props.after}</div>;
    }

    return (
        <div {...rest} className={cx(classes.root, className)} data-header-position={position} ref={ref}>
            {before}
            <div className={classes.contents}>
                {contents}
            </div>
            {after}
        </div>
    );
});

Header.displayName = "Header";
Header.toString = () => SELECTORS.root;

const HeaderBeforeSelector = SELECTORS.before;
const HeaderContentsSelector = SELECTORS.contents;
const HeaderAfterSelector = SELECTORS.after;

export { Header, HeaderBeforeSelector, HeaderContentsSelector, HeaderAfterSelector };
export type { HeaderProps };
