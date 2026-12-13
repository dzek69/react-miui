import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { darkTheme } from "../../../theme";
import { Stats } from "./Stats";

const sampleStats = [
    {
        label: "Temperature",
        value: "32°C",
    },
    {
        label: "Used",
        value: "320.3 mAh",
    },
    {
        label: "Used for",
        value: "14h 32m",
    },
];

const darkWrapperClass = css({
    background: "background",
    padding: "20px",
});

const greenWrapperClass = css({
    background: "green1Darker",
    height: "200px",
    display: "flex",
    alignItems: "flex-end",
});

const lightWrapperClass = css({
    background: "activeBg",
    height: "200px",
    display: "flex",
    alignItems: "flex-end",
});

const meta: Meta<typeof Stats> = {
    title: "UI/Stats",
    component: Stats,
    parameters: {
        layout: "padded",
    },
    tags: ["autodocs"],
    args: {
        stats: sampleStats,
        variant: "auto",
    },
    argTypes: {
        stats: {
            control: "object",
            description: "List of stats to display",
        },
        variant: {
            control: "inline-radio",
            options: ["auto", "light", "dark"],
            description: "Color scheme: `auto` follows the app theme, "
                + "`light`/`dark` force light/dark letters for custom backgrounds",
        },
    },
};

type Story = StoryObj<typeof Stats>;

/**
 * Default usage — no wrappers, no background, no props besides the data.
 * With the default `variant="auto"` the colors come from the current app theme,
 * so this should look right in both light and dark themes.
 */
const Unstyled: Story = {
    render: (args) => <Stats {...args} />,
};

/**
 * The same unstyled usage rendered inside the dark theme,
 * to verify that `variant="auto"` follows the app theme.
 */
const UnstyledDarkTheme: Story = {
    render: (args) => (
        <div className={`${darkTheme.toString()} ${darkWrapperClass}`}>
            <Stats {...args} />
        </div>
    ),
};

/**
 * Forced light styling (slight background lightening + light letters),
 * for use on custom dark/colorful backgrounds regardless of the app theme.
 */
const ForcedLight: Story = {
    args: {
        variant: "light",
    },
    render: (args) => (
        <div className={greenWrapperClass}>
            <Stats {...args} />
        </div>
    ),
};

/**
 * Forced dark styling (slight background darkening + dark letters),
 * for use on custom light backgrounds regardless of the app theme.
 */
const ForcedDark: Story = {
    args: {
        variant: "dark",
    },
    render: (args) => (
        <div className={lightWrapperClass}>
            <Stats {...args} />
        </div>
    ),
};

/**
 * Stats component with more items to demonstrate how spacing and separators adapt.
 */
const WithMoreItems: Story = {
    args: {
        stats: [
            ...sampleStats,
            {
                label: "Voltage",
                value: "4.2V",
            },
            {
                label: "Capacity",
                value: "5000 mAh",
            },
        ],
        variant: "light",
    },
    render: (args) => (
        <div className={greenWrapperClass}>
            <Stats {...args} />
        </div>
    ),
};

/**
 * Custom styled variant of the Stats component with a different color scheme.
 */
const customStatsClass = css({
    "--stats-border": "1px solid rgba(0, 0, 100, 0.2)",
    "--stats-bg": "linear-gradient(to bottom, rgba(100, 149, 237, 0.1), rgba(100, 149, 237, 0.2))",
    "--stats-value-color": "#1a237e",
    "--stats-label-color": "#3949ab",

    "borderRadius": "8px 8px 0 0",
    "boxShadow": "0 -2px 10px rgba(0, 0, 0, 0.05)",

    // the parts are targeted through the class names the component exposes (`StatsValueSelector` etc.),
    // spelled out here because panda can only extract literal selectors
    "& .rm-stats__value": {
        fontSize: "1.5rem",
        fontWeight: "bold",
    },

    "& .rm-stats__label": {
        textTransform: "uppercase",
        letterSpacing: "0.05em",
        fontSize: "0.8rem",
    },

    "& .rm-stats__separator": {
        borderLeft: "2px dotted rgba(0, 0, 100, 0.2)",
    },

    "& .rm-stats__item": {
        "transition": "transform 0.2s ease",

        "&:hover": {
            transform: "translateY(-5px)",
        },
    },
});

/**
 * A custom styled version of the Stats component with blue color scheme
 * and interactive hover effects.
 */
const CustomStyled: Story = {
    render: (args) => (
        <div
            style={{
                background: "#e8eaf6",
                height: "200px",
                display: "flex",
                alignItems: "flex-end",
            }}
        >
            <Stats className={customStatsClass} stats={args.stats} />
        </div>
    ),
};

export { Unstyled, UnstyledDarkTheme, ForcedLight, ForcedDark, WithMoreItems, CustomStyled };
export default meta;
