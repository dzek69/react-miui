import React, { useCallback } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { Button } from "./Button";

// TODO better docs

const meta: Meta = {
    title: "Components/UI/Button",
    component: Button,
    tags: ["autodocs", "ui"],
    argTypes: {
        inline: { control: "boolean", description: "Shrinks the button to its content" },
        outline: { control: "boolean", description: "Light background with a grey border instead of the green fill" },
        disabled: { control: "boolean" },
    },
    args: {
        inline: false,
        outline: false,
        disabled: false,
    },
};

type Story = StoryObj<typeof Button>;

const Primary: Story = {
    args: {
        children: "Click me",
        onClick: () => { alert("Clicked"); },
    },
};

const containerClass = css({
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1rem",
});

const MultipleAtOnce: Story = {
    render: () => {
        const handleClick = useCallback(() => {
            alert("Clicked");
        }, []);

        return (
            <div className={containerClass}>
                <Button onClick={handleClick}>Basic button</Button>
                <Button disabled={true} onClick={handleClick}>Disabled button</Button>
                <Button inline={true} onClick={handleClick}>Inline button</Button>
                <Button outline={true} onClick={handleClick}>Outline button</Button>
            </div>
        );
    },
};

export {
    Primary,
    MultipleAtOnce,
};

export default meta;
