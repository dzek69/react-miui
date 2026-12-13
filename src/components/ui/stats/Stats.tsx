import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { stats as statsRecipe } from "../../../styled-system/recipes";

// slot classes are deterministic (`className` in Stats.recipe.ts), which keeps the selector
// exports plain strings instead of runtime-generated hashes
const SELECTORS = {
    root: ".rm-stats__root",
    item: ".rm-stats__item",
    separator: ".rm-stats__separator",
    label: ".rm-stats__label",
    value: ".rm-stats__value",
};

type Stat = {
    label: string;
    value: React.ReactNode;
};

type StatsProps = React.ComponentPropsWithoutRef<"ul"> & {
    stats: Stat[];
    /**
     * Color scheme: `auto` follows the app theme, `light`/`dark` force light/dark letters for custom backgrounds.
     */
    variant?: "auto" | "light" | "dark" | undefined;
};

const Stats = forwardRef<HTMLUListElement, StatsProps>(({ stats, variant, className, ...props }, ref) => {
    const classes = statsRecipe(variant ? { variant } : {});

    const list = stats.map((s, k) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={k} className={classes.item}>
            <span className={classes.value}>{s.value}</span>
            <span className={classes.label}>{s.label}</span>
        </li>
    ));

    const len = list.length;
    for (let i = 0; i < len - 1; i++) {
        // eslint-disable-next-line @typescript-eslint/no-magic-numbers
        list.splice((i * 2) + 1, 0, <li key={`separator${i}`} className={classes.separator} />);
    }

    return (
        <ul {...props} className={cx(classes.root, className)} ref={ref}>
            {list}
        </ul>
    );
});

Stats.displayName = "Stats";
Stats.toString = () => SELECTORS.root;

const StatsItemSelector = SELECTORS.item;
const StatsSeparatorSelector = SELECTORS.separator;
const StatsLabelSelector = SELECTORS.label;
const StatsValueSelector = SELECTORS.value;

export {
    Stats,
    StatsItemSelector,
    StatsSeparatorSelector,
    StatsLabelSelector,
    StatsValueSelector,
};
export type { StatsProps, Stat };
