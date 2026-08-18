import React, { forwardRef } from "react";

import { useForwardedRef } from "@bedrock-layout/use-forwarded-ref";

import type { ReactNode } from "react";
import type { ICON } from "../../icons/Icon";

import { cx } from "../../../styled-system/css";
import { headericonaction as headerIconActionRecipe } from "../../../styled-system/recipes";
import { useRipple } from "../../../utils/useRipple";
import { Icon } from "../../icons/Icon";

interface LinkProps { // @TODO extract? - same on list item
    href: string;
    children: React.ReactNode;
}

interface Props {
    /**
     * Icon to display. Can be a string (for build in icons) or a ReactNode (any icon component).
     */
    icon?: ICON | Exclude<ReactNode, string>;
    /**
     * Function to call when the icon is clicked.
     */
    onClick?: () => void;
    /**
     * If given it will make the icon a native link.
     */
    href?: string;
    /**
     * If given it will make the icon a custom link. `to` will be passed to given `Link` component as `href`.
     */
    to?: string;
    /**
     * Custom link component to use. Use with `to` prop.
     */
    Link?: React.ComponentClass<LinkProps> | React.FC<LinkProps>;
    /**
     * Additional class name to apply.
     */
    className?: string | undefined;
}

// slot classes are deterministic (`className` in HeaderIconAction.recipe.ts), which keeps
// the selector exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    control: ".rm-headericonaction__control",
    icon: ".rm-headericonaction__icon",
};

/**
 * Use this component if you need a clickable icon that stylistically fits the header.
 * It can be a simple link, a button or a custom link component.
 */
const HeaderIconAction = forwardRef<HTMLAnchorElement | HTMLButtonElement, Props>((props, ref) => { // eslint-disable-line max-lines-per-function
    const { icon, href, to, Link, className, ...restProps } = props;
    const innerRef = useForwardedRef<HTMLAnchorElement | HTMLButtonElement | null>(ref);
    const ripple = useRipple({ ref: innerRef });
    const classes = headerIconActionRecipe();

    let content: ReactNode = icon;
    if (typeof icon === "string") {
        content = <Icon name={icon as ICON} className={classes.icon} />;
    }

    if (to) {
        if (!Link) {
            throw new TypeError("`to` prop given without `Link` component");
        }

        return (
            <Link href={to} {...restProps}>
                <a
                    ref={innerRef as React.Ref<HTMLAnchorElement>}
                    className={cx(classes.control, props.className)}
                    onPointerDown={ripple.onPointerDown}
                    onKeyDown={ripple.onKeyDown}
                >
                    {content}
                    {ripple.ripples}
                </a>
            </Link>
        );
    }

    if (href) {
        return (
            <a
                ref={innerRef as React.Ref<HTMLAnchorElement>}
                href={href}
                className={cx(classes.control, props.className)}
                onPointerDown={ripple.onPointerDown}
                onKeyDown={ripple.onKeyDown}
                {...restProps}
            >
                {content}
                {ripple.ripples}
            </a>
        );
    }

    return (
        <button
            type={"button"}
            ref={innerRef as React.Ref<HTMLButtonElement>}
            className={cx(classes.control, props.className)}
            onClick={props.onClick}
            onPointerDown={ripple.onPointerDown}
            onKeyDown={ripple.onKeyDown}
        >
            {content}
            {ripple.ripples}
        </button>
    );
});

HeaderIconAction.displayName = "HeaderIconAction";
HeaderIconAction.toString = () => SELECTORS.control;

const HeaderIconActionIconSelector = SELECTORS.icon;

export { HeaderIconAction, HeaderIconActionIconSelector };
