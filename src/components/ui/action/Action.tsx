import React, { forwardRef } from "react";

import { omit } from "@ezez/utils";

import type { ReactNode } from "react";
import type { ICON } from "../../icons/Icon";

import { cx } from "../../../styled-system/css";
import { action as actionRecipe } from "../../../styled-system/recipes";
import { Icon } from "../../icons/Icon";

interface LinkProps { // @TODO extract? - same on list item
    href: string;
    children: React.ReactNode;
}

type NativeLinkProps = {
    /**
     * If action should be a native link provide target URL as `href`
     */
    href: string;
    type?: never;
};

type RouterLinkProps = {
    /**
     * If action should be a routed link provide target URL as `to` and `Link` component
     */
    to: string;
    /**
     * If action should be a routed link provide target URL as `to` and `Link` component
     */
    Link: React.ComponentClass<LinkProps> | React.FC<LinkProps>;
    type?: never;
};

type ButtonProps = {
    /**
     * If action should be a button provide `onClick` handler
     */
    type?: React.ComponentPropsWithoutRef<"button">["type"];
};

type CommonProps = {
    /**
     * Standard onClick handler (with no event)
     */
    onClick?: () => void;
    /**
     * Icon to be displayed
     */
    icon?: ICON | Exclude<ReactNode, string>;
    /**
     * Label to be displayed below the icon
     */
    label?: ReactNode;
    /**
     * Custom class name
     */
    className?: string;
    badge?: ReactNode;
};

type Props = (NativeLinkProps | RouterLinkProps | ButtonProps) & CommonProps;

// slot classes are deterministic (`className` in Action.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    control: ".rm-action__control",
    circle: ".rm-action__circle",
    badge: ".rm-action__badge",
};

/**
 * Action is a round-shaped button or a link, usually used at headers/toolbars.
 *
 * Its label is displayed below the circular shape.
 */
const Action = forwardRef<HTMLAnchorElement | HTMLButtonElement, Props>((props, ref) => { // eslint-disable-line max-lines-per-function
    const { icon, label, ..._restProps } = props;
    const restProps = omit(
        _restProps as Record<string, unknown>, ["to", "Link", "href", "type"],
    ) as Omit<Props, "to" | "Link" | "href" | "type" | "icon" | "label">;

    const classes = actionRecipe();

    let iconElem: ReactNode = icon;
    if (typeof icon === "string") {
        iconElem = <Icon name={icon as ICON} />;
    }

    const labelElem = label ? <div>{label}</div> : null;

    const content = (
        <>
            <div className={classes.circle}>
                {props.badge ? <div className={classes.badge}>{props.badge}</div> : null}{iconElem}
            </div>
            {labelElem}
        </>
    );

    if ("to" in props) {
        if (!("Link" in props)) {
            throw new TypeError("`to` prop given without `Link` component");
        }

        return (
            <props.Link href={props.to} {...restProps}>
                <a ref={ref as React.Ref<HTMLAnchorElement>} className={cx(classes.control, props.className)}>
                    {content}
                </a>
            </props.Link>
        );
    }

    if ("href" in props) {
        return (
            <a
                ref={ref as React.Ref<HTMLAnchorElement>}
                href={props.href}
                className={cx(classes.control, props.className)}
                {...restProps}
            >
                {content}
            </a>
        );
    }

    return (

        <button
            ref={ref as React.Ref<HTMLButtonElement>}
            onClick={props.onClick}
            className={cx(classes.control, props.className)}
            type={props.type ?? "button"}
        >
            {content}
        </button>
    );
});

Action.displayName = "Action";
Action.toString = () => SELECTORS.control;

const ActionCircleSelector = SELECTORS.circle;
const ActionBadgeSelector = SELECTORS.badge;

export { Action, ActionCircleSelector, ActionBadgeSelector };

export type { Props as ActionProps };
