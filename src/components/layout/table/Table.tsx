import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { table as tableRecipe } from "../../../styled-system/recipes";

type TableProps = React.ComponentPropsWithoutRef<"table"> & {
    striped?: boolean;
    centered?: boolean;
    wide?: boolean;
};

// slot class is deterministic (`className` in Table.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    root: ".rm-table__root",
};

const Table = forwardRef<HTMLTableElement, TableProps>((props, ref) => {
    const { striped, centered, wide, className, children, ...rest } = props;

    const classes = tableRecipe({
        ...(striped ? { striped } : {}),
        ...(centered ? { centered } : {}),
        ...(wide ? { wide } : {}),
    });

    return (
        <table {...rest} className={cx(classes.root, className)} ref={ref}>
            {children}
        </table>
    );
});

Table.displayName = "Table";
Table.toString = () => SELECTORS.root;

export { Table };
export type { TableProps };
