import React, { forwardRef } from "react";

import { cx } from "../../../styled-system/css";
import { section as sectionRecipe } from "../../../styled-system/recipes";

type SearchContainerProps = React.ComponentPropsWithoutRef<"div">;

// slot class is deterministic (`className` in Section.recipe.ts), which keeps the selector
// export a plain string instead of a runtime-generated hash
const SELECTORS = {
    search: ".rm-section__search",
};

const SearchContainer = forwardRef<HTMLDivElement, SearchContainerProps>((props, ref) => {
    const { className, children, ...rest } = props;

    const classes = sectionRecipe();

    return (
        <div {...rest} className={cx(classes.search, className)} ref={ref}>
            {children}
        </div>
    );
});

SearchContainer.displayName = "SearchContainer";
SearchContainer.toString = () => SELECTORS.search;

export { SearchContainer };
export type { SearchContainerProps };
