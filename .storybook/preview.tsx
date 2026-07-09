import React from "react";
import type { Preview } from "@storybook/react";
import {cssReset, darkTheme, injectGlobalStyles, ToasterProvider, TooltipProvider} from "../src";

import "../src/panda.layers.css";

// Theme class goes on <body> so portaled content (toasts, modals, drawers) is themed too.
const ThemeSync = ({dark}: {dark: boolean}) => {
    React.useEffect(() => {
        document.body.classList.toggle(darkTheme.toString(), dark);
    }, [dark]);
    return null;
};

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/,
            },
        },
    },
    globalTypes: {
        theme: {
            description: "react-miui color theme",
            toolbar: {
                title: "Theme",
                icon: "paintbrush",
                items: [
                    {value: "light", title: "Light", icon: "sun"},
                    {value: "dark", title: "Dark", icon: "moon"},
                ],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: {
        theme: "light",
    },
    decorators: [
        (Story, context) =>{
            injectGlobalStyles();
            return (
                <>
                    <style id={"miui-css-reset"} dangerouslySetInnerHTML={{__html: cssReset}}/>
                    <style>
                        {`.docblock-argstable textarea[id] { box-sizing: content-box; }`}
                        {`#storybook-root { height: 100%; }`}
                        {`body { background: var(--colors-background); }`}
                        {/* story preview blocks on Docs pages follow the theme background too */}
                        {`.docs-story { background: var(--colors-background); }`}
                    </style>
                    <ThemeSync dark={context.globals.theme === "dark"}/>
                    {/* transform creates a stacking context — mirrors what real apps */}
                    {/* often do above ToasterProvider and surfaces the toast-under-modal bug. */}
                    <div style={{transform: "translateZ(0)"}}>
                        <ToasterProvider>
                            <TooltipProvider>
                                <Story/>
                            </TooltipProvider>
                        </ToasterProvider>
                    </div>
                </>
            );
        },
    ]

};

export default preview;
