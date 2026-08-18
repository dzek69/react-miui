import React, { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../styled-system/css";
import { Section } from "../layout/section/Section";
import { ColorPicker } from "./ColorPicker";

const meta: Meta<typeof ColorPicker> = {
    title: "Components/Form/ColorPicker",
    component: ColorPicker,
    tags: ["autodocs", "form"],
    argTypes: {
        variant: {
            control: { type: "select" },
            options: [undefined, "pill"],
            description: "`pill` turns the round swatch into a labelled pill",
        },
        label: {
            control: "text",
            description: "Rendered inside the swatch — only really fits the `pill` variant",
        },
        error: { control: "boolean" },
        disabled: { control: "boolean" },
        readOnly: { control: "boolean" },
        // owned by each story's own state
        value: { table: { disable: true } },
        onChange: { table: { disable: true } },
    },
    args: {
        error: false,
        disabled: false,
        readOnly: false,
    },
};

type Story = StoryObj<typeof ColorPicker>;

const containerClass = css({
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    padding: "1rem",
});

const rowClass = css({
    display: "flex",
    gap: "1rem",
    alignItems: "center",
    flexWrap: "wrap",
});

const Basic: Story = {
    render: (args) => {
        const [color, setColor] = useState("#3ec234");

        return (
            <Section vertical={true} horizontal={true}>
                <div className={rowClass}>
                    <ColorPicker
                        {...args}
                        value={color}
                        name={"basic-color"}
                        onChange={(e) => { setColor(e.target.value); }}
                    />
                    <span>Selected: {color}</span>
                </div>
            </Section>
        );
    },
};

const PillVariant: Story = {
    args: {
        variant: "pill",
        label: "Choose Color",
    },
    render: (args) => {
        const [color, setColor] = useState("#008ad2");

        return (
            <Section vertical={true} horizontal={true}>
                <div style={{ width: "200px" }}>
                    <ColorPicker
                        {...args}
                        value={color}
                        name={"pill-color"}
                        onChange={(e) => { setColor(e.target.value); }}
                    />
                </div>
                <p>Selected: {color}</p>
            </Section>
        );
    },
};

const States: Story = {
    render: () => {
        const [color, setColor] = useState("#d2f39f");

        return (
            <div className={containerClass}>
                <Section vertical={true} horizontal={true}>
                    <h3>Different States</h3>
                    <div className={rowClass}>
                        <ColorPicker
                            value={color}
                            name={"normal"}
                            onChange={(e) => { setColor(e.target.value); }}
                        />

                        <ColorPicker
                            value={color}
                            name={"disabled"}
                            onChange={(e) => { setColor(e.target.value); }}
                            disabled={true}
                        />

                        <ColorPicker
                            value={color}
                            name={"readonly"}
                            onChange={(e) => { setColor(e.target.value); }}
                            readOnly={true}
                        />

                        <ColorPicker
                            value={color}
                            name={"error"}
                            onChange={(e) => { setColor(e.target.value); }}
                            error={true}
                        />
                    </div>
                </Section>

                <Section vertical={true} horizontal={true}>
                    <h3>Pill States</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "200px" }}>
                        <ColorPicker
                            value={color}
                            name={"pill-normal"}
                            onChange={(e) => { setColor(e.target.value); }}
                            variant={"pill"}
                            label={"Normal"}
                        />

                        <ColorPicker
                            value={color}
                            name={"pill-disabled"}
                            onChange={(e) => { setColor(e.target.value); }}
                            variant={"pill"}
                            label={"Disabled"}
                            disabled={true}
                        />

                        <ColorPicker
                            value={color}
                            name={"pill-readOnly"}
                            onChange={(e) => { setColor(e.target.value); }}
                            variant={"pill"}
                            label={"Read only"}
                            readOnly={true}
                        />

                        <ColorPicker
                            value={color}
                            name={"pill-error"}
                            onChange={(e) => { setColor(e.target.value); }}
                            variant={"pill"}
                            label={"With Error"}
                            error={true}
                        />
                    </div>
                </Section>
            </div>
        );
    },
};

export default meta;

export {
    Basic,
    PillVariant,
    States,
};
