import React, { forwardRef, useRef } from "react";

import { cx } from "../../../styled-system/css";
import { listitem as listItemRecipe } from "../../../styled-system/recipes";
import { fnWithProps } from "../../../types/fnWithProps";
import { useRipple } from "../../../utils/useRipple";
import { ICON, Icon } from "../../icons/Icon";
import { Label } from "./Label";
import { Value } from "./Value";

interface LinkProps {
    href: string;
    children: React.ReactNode;
}

type Ratio = `${number}` | "";

type SlashSeparatedNumbers
    = | Ratio
        | `${Ratio}/${Ratio}`
        | `${Ratio}/${Ratio}/${Ratio}`
        | `${Ratio}/${Ratio}/${Ratio}/${Ratio}`
        | `${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}`
        | `${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}`
        | `${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}`
        | `${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}`
        | `${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}`
        | `${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}/${Ratio}`;

interface Props {
    href?: string;
    to?: string;
    onClick?: () => void;
    Link?: React.ComponentClass<LinkProps> | React.FC<LinkProps>;
    ratio?: SlashSeparatedNumbers;
}

interface SubComponents {
    Label: typeof Label;
    Value: typeof Value;
}

// slot classes are deterministic (`className` in Item.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-listitem__root",
    inner: ".rm-listitem__inner",
    icon: ".rm-listitem__icon",
};

const ListItemInnerContainerClassNameSelector = SELECTORS.inner;

// the icon slot has no variants, so its class never changes
const iconClassName = listItemRecipe().icon;
const icon = <Icon name={ICON.forward} className={iconClassName} />;
const noIcon = <span className={iconClassName} />;

type StyledItemProps = React.ComponentPropsWithoutRef<"li"> & {
    inset?: boolean;
    selected?: boolean;
};

type ListItemProps = StyledItemProps & Props;

/**
 * Represents a single item in a list.
 *
 * It has two subcomponents:
 * - `Label`: for rendering the label with sublabel (usually on the left)
 * - `Value`: for rendering the value (usually on the right)
 * It can be however used with any children.
 *
 * `ratio` prop can be used to set the flex ratio of each child. The child must support the `style` prop.
 *
 * List.Item has two variants:
 * - `inset`: which adds padding to the left and right side of the item - it should be used when the list is inset (it's
 * applied automatically if used within `List` component)
 * - `selected`: which renders an arrow on the left side, useful when creating a radio-like list (please note that not
 * sending `selected` is different from sending `false`)
 *
 * It accepts few more props:
 * - `href`: if given it will render an anchor tag with the given href
 * - `to`: if given it will render an anchor tag wrapped in a link using the given `Link` component
 * - `onClick`: if given it will render a button tag with the given onClick handler (it can be passed with `href` too)
 */
const ItemBase = forwardRef<
    HTMLLIElement, StyledItemProps & Props
>(({ href, to, onClick, Link, ratio, inset, selected, className, ...props }, ref) => { // eslint-disable-line max-lines-per-function, max-statements
    const innerRef = useRef<HTMLElement | null>(null);
    const ripple = useRipple({ ref: innerRef });

    const classes = listItemRecipe({
        ...(inset ? { inset } : {}),
        ...(selected ? { selected } : {}),
    });
    const rootClassName = cx(classes.root, className);

    const r = ratio ? ratio.split("/") : [];

    const pre = typeof selected === "boolean"
        ? <Label>{selected ? icon : noIcon}</Label>
        : null;

    const ren = !r.length
        ? props.children
        : React.Children.map(props.children, (child, index) => {
            if (!child || typeof child !== "object" || !("type" in child)) {
                return child;
            }

            const flex = r[index] ?? undefined;
            if (flex === undefined) {
                return child;
            }
            return React.cloneElement(child, {
                style: { flex },
            });
        }) ?? [];

    const interactive = Boolean(onClick ?? href ?? to);
    const rippleProps = interactive
        ? { onPointerDown: ripple.onPointerDown, onKeyDown: ripple.onKeyDown }
        : {};

    if (to) {
        if (!Link) {
            throw new TypeError("`to` prop given without `Link` component");
        }

        return (
            <li {...props} className={rootClassName} ref={ref}>
                <Link href={to}>
                    <a
                        className={classes.inner}
                        href={to}
                        ref={innerRef as React.Ref<HTMLAnchorElement>}
                        {...rippleProps}
                    >
                        {pre}{ren}{ripple.ripples}
                    </a>
                </Link>
            </li>
        );
    }

    if (href) {
        return (
            <li {...props} className={rootClassName} ref={ref}>
                <a
                    className={classes.inner}
                    href={href}
                    onClick={onClick}
                    ref={innerRef as React.Ref<HTMLAnchorElement>}
                    {...rippleProps}
                >
                    {pre}{ren}{ripple.ripples}
                </a>
            </li>
        );
    }

    if (onClick) {
        return (
            <li {...props} className={rootClassName} ref={ref}>
                <button
                    type={"button"}
                    className={classes.inner}
                    onClick={onClick}
                    ref={innerRef as React.Ref<HTMLButtonElement>}
                    {...rippleProps}
                >
                    {pre}{ren}{ripple.ripples}
                </button>
            </li>
        );
    }

    return <li {...props} className={rootClassName} ref={ref}><div className={classes.inner}>{pre}{ren}</div></li>;
});

ItemBase.displayName = "List.Item";

const Item = fnWithProps(ItemBase, {
    Label,
    Value,
});
Item.toString = () => SELECTORS.root;

export { Item, ListItemInnerContainerClassNameSelector };

export type {
    Props as ItemProps,
    ListItemProps,
    SubComponents as ItemSubComponents,
};
