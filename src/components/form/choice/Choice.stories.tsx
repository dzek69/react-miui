import React, { useId, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ChoiceProps } from "./Choice";

import { css } from "../../../styled-system/css";
import { toObjectValue } from "../../../utils/index";
import { Section } from "../../layout/section/Section";
import { Choice } from "./Choice";

const meta: Meta<typeof Choice> = {
    title: "Components/Form/Choice",
    component: Choice,
    tags: ["autodocs", "form"],
    argTypes: {
        values: {
            control: "object",
            description: "Plain strings or `{ label, value }` objects",
        },
        wide: {
            control: "boolean",
            description: "Stretches the choice to the full width of its container",
        },
        unaligned: {
            control: "boolean",
            description: "Drops the automatic horizontal centering (aligns to the left)",
        },
        // owned by each story's own state, not by controls
        value: { table: { disable: true } },
        onChange: { table: { disable: true } },
        // see useGroupName below
        name: { table: { disable: true } },
    },
    args: {
        wide: false,
        unaligned: false,
    },
};

type Story = StoryObj<typeof Choice>;

/**
 * Radios sharing a `name` form one group across the whole document, and the docs page renders
 * the same story more than once — without a per-instance name those copies would fight over
 * which radio is checked. Real apps just pass a name of their own.
 */
const useGroupName = () => {
    return useId();
};

/**
 * Keeps the selection valid even after the `values` control is edited.
 */
const useChoiceState = (values: ChoiceProps["values"] | undefined) => {
    const [current, setCurrent] = useState("");
    const options = (values ?? []).map(toObjectValue);
    const selected = options.some(o => o.value === current)
        ? current
        : (options[0]?.value ?? "");

    return { selected, setCurrent };
};

const Basic: Story = {
    args: {
        values: ["Single", "Multiple words"],
    },
    render: (args) => {
        const name = useGroupName();
        const { selected, setCurrent } = useChoiceState(args.values);

        return (
            <Section vertical={true} horizontal={true}>
                <Choice
                    {...args}
                    name={name}
                    value={selected}
                    onChange={setCurrent}
                />
            </Section>
        );
    },
};

const WithObjectValues: Story = {
    args: {
        values: [
            {
                label: "Option 1",
                value: "one",
            },
            {
                label: "Option 2",
                value: "two",
            },
            {
                label: "Option 3",
                value: "three",
            },
        ],
    },
    render: (args) => {
        const name = useGroupName();
        const { selected, setCurrent } = useChoiceState(args.values);

        return (
            <Section vertical={true} horizontal={true}>
                <Choice
                    {...args}
                    name={name}
                    value={selected}
                    onChange={setCurrent}
                />
                <p>Current value: {selected}</p>
            </Section>
        );
    },
};

const containerClass = css({
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    padding: "1rem",
});

// the component reads these custom properties, so any way of setting them recolors it
const blueClass = css({
    "--choice-text": "#59a5c2",
    "--choice-border": "#10a4dc",
    "--choice-bg": "#f9fdff",
    "--choice-active-text": "#145b79",
    "--choice-active-bg": "#ddf5ff",
});

const Variants: Story = {
    args: {
        values: [
            { label: "Option 1", value: "one" },
            { label: "Option 2", value: "two" },
            { label: "Option 3", value: "three" },
        ],
    },
    render: (args) => {
        const name = useGroupName();
        const { selected, setCurrent } = useChoiceState(args.values);
        const shared = {
            values: args.values,
            value: selected,
            onChange: setCurrent,
        };

        return (
            <div className={containerClass}>
                <Section vertical={true} horizontal={true}>
                    <h3>Default (centered)</h3>
                    <Choice {...shared} name={name + "-default"} />
                </Section>

                <Section vertical={true} horizontal={true}>
                    <h3>Wide variant</h3>
                    <Choice {...shared} name={name + "-wide"} wide={true} />
                </Section>

                <Section vertical={true} horizontal={true}>
                    <h3>Left aligned variant</h3>
                    <Choice {...shared} name={name + "-left"} unaligned={true} />
                </Section>

                <Section vertical={true} horizontal={true}>
                    <h3>Custom colors</h3>
                    <Choice {...shared} name={name + "-blue"} className={blueClass} />
                </Section>
            </div>
        );
    },
};

export default meta;

export {
    Basic,
    WithObjectValues,
    Variants,
};
