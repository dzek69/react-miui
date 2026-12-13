import React, { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { Header } from "../../layout/header/Header";
import { Selector } from "./Selector";

const meta: Meta = {
    title: "Components/UI/Selector",
    component: Selector,
    tags: ["autodocs", "ui"],
    args: {
        values: ["Recent", "Categories", "Whole Disk"],
        value: "Recent",
    },
    argTypes: {
        onChange: {
            action: "onChange",
        },
    },
};

type Story = StoryObj<typeof Selector>;

const Primary: Story = {
    render: (args) => {
        const [current, setCurrent] = useState(args.value ?? "");

        return (
            <Selector
                {...args}
                value={current}
                onChange={(value: string) => {
                    setCurrent(value);
                    if (args.onChange) {
                        args.onChange(value);
                    }
                }}
            />
        );
    },
};

const WithinHeader: Story = {
    render: (args) => {
        const [current, setCurrent] = useState(args.value ?? "");

        return (
            <Header>
                <Selector
                    {...args}
                    value={current}
                    onChange={(value: string) => {
                        setCurrent(value);
                        if (args.onChange) {
                            args.onChange(value);
                        }
                    }}
                />
            </Header>
        );
    },
};

// the item is targeted through the class name the component exposes (`SelectorItemSelector`),
// spelled out here because panda can only extract literal selectors
const customSelectorClass = css({
    "backgroundColor": "blue2",
    "borderRadius": "8px",
    "&&": {
        "--selector-active": "token(colors.green1)",
    },

    "& .rm-selector__item": {
        fontFamily: "serif",
        fontWeight: "bold",
    },
});

const CustomStyled: Story = {
    render: (args) => {
        const [current, setCurrent] = useState(args.value ?? "");

        return (
            <Selector
                {...args}
                className={customSelectorClass}
                value={current}
                onChange={(value: string) => {
                    setCurrent(value);
                    if (args.onChange) {
                        args.onChange(value);
                    }
                }}
            />
        );
    },
    args: {
        values: ["Music", "Video", "Photos", "Documents"],
    },
};

const manyValues = [
    "First element",
    "Apple",
    "Pie",
    "Dogs and cats",
    "Flying vehicles",
    "Random text that is very long",
    "Computer",
    "Leaflet",
    "Jar of nuts",
    "POE Network Switch",
];

const MultiLine: Story = {
    render: (args) => {
        const [current, setCurrent] = useState(args.value ?? "");

        return (
            <Header>
                <Selector
                    {...args}
                    multiLine={true}
                    value={current}
                    values={manyValues}
                    onChange={(value: string) => {
                        setCurrent(value);
                        if (args.onChange) {
                            args.onChange(value);
                        }
                    }}
                />
            </Header>
        );
    },
};

// the selector is spelled out because panda extracts styles statically and cannot resolve
// `HeaderContentsSelector` across modules; the value is the same
const lengthyHeaderClass = css({
    "& .rm-header__contents": { overflow: "hidden" },
});

const Lengthy: Story = {
    render: (args) => {
        const [current, setCurrent] = useState(args.value ?? "");

        return (
            <Header className={lengthyHeaderClass}>
                <Selector
                    {...args}
                    values={manyValues}
                    multiLine={false}
                    value={current}
                    onChange={(value: string) => {
                        setCurrent(value);
                        if (args.onChange) {
                            args.onChange(value);
                        }
                    }}
                />
            </Header>
        );
    },
};

export {
    Primary,
    WithinHeader,
    CustomStyled,
    Lengthy,
    MultiLine,
};

export default meta;
