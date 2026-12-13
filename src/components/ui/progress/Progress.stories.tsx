import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { Progress } from "./Progress";

const meta: Meta = {
    title: "Components/UI/Progress",
    component: Progress,
    tags: ["autodocs", "layout"],
    args: {
        value: 25,
        valueFrom: 15,
        scaleFrom: 10,
        scaleTo: 30,
    },
};

type Story = StoryObj<typeof Progress>;

const Primary: Story = {};

// the value bar is targeted through the class name the component exposes (`ProgressValueSelector`),
// spelled out here because panda can only extract literal selectors
const customProgressClass = css({
    "--value-background-color":
        "linear-gradient(to right, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #8b00ff)",

    "& .rm-progress__value": {
        borderWidth: 0,
    },
});

const CustomizedColors: Story = {
    render: (args) => {
        return <Progress {...args} className={customProgressClass} />;
    },
};

export default meta;
export {
    Primary,
    CustomizedColors,
};
