import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { ICON, Icon } from "../icons/Icon";
import { Button } from "../ui/button/Button";
import { Gap } from "../utils/Gap";
import { Select } from "./Select";

const meta: Meta = {
    title: "Components/Form/Select",
    component: Select,
    tags: ["autodocs", "form"],
    argTypes: {
        error: { type: "boolean" },
        disabled: { type: "boolean" },
    },
};

type Story = StoryObj<typeof Select>;

const options = [
    <option key={"1"} value={"1"}>First</option>,
    <option key={"2"} value={"2"}>Second</option>,
    <option key={"3"} value={"3"}>Third</option>,
];

const Primary: Story = {
    args: {
        children: options,
        disabled: false,
    },
};

const WithLabel: Story = {
    args: {
        label: "Favorite option",
        children: options,
    },
};

const FloatingLabel: Story = {
    render: () => (
        <Gap>
            <Select label={"Pinned label (default)"}>{options}</Select>
            <Select label={"Floating label"} pinnedLabel={false}>
                <option value={""} />
                {options}
            </Select>
            <Select label={"Preselected"} pinnedLabel={false} defaultValue={"2"}>
                <option value={""} />
                {options}
            </Select>
            <Select label={"Error state"} pinnedLabel={false} error={true}>
                <option value={""} />
                {options}
            </Select>
            <Select label={"Disabled"} pinnedLabel={false} disabled={true}>
                <option value={""} />
                {options}
            </Select>
        </Gap>
    ),
};

const PrefixSuffix: Story = {
    render: () => (
        <Gap>
            <Select prefix={<Icon name={ICON.battery} />}>{options}</Select>
            <Select suffix={"kWh"}>{options}</Select>
            <Select prefix={<Icon name={ICON.battery} />} suffix={"kWh"}>{options}</Select>
            <Select label={"With label"} prefix={<Icon name={ICON.battery} />} suffix={"kWh"}>{options}</Select>
            <Select label={"Floating label"} pinnedLabel={false} prefix={<Icon name={ICON.battery} />}>
                <option value={""} />
                {options}
            </Select>
            <Select prefix={"Text prefix"} suffix={"kWh"} error={true}>{options}</Select>
            <Select prefix={<Icon name={ICON.battery} />} suffix={"kWh"} disabled={true}>{options}</Select>
        </Gap>
    ),
};

const Validation: Story = {
    render: () => (
        <form
            onSubmit={(e) => {
                e.preventDefault();
            }}
        >
            <Gap>
                <div>
                    {"Native validity is tracked — hit Submit with nothing selected and the field turns red,"
                        + " pick any option and it clears."}
                </div>
                <Select name={"choice"} label={"Required choice"} pinnedLabel={false} required={true}>
                    <option value={""} />
                    {options}
                </Select>
                <Button type={"submit"}>{"Submit"}</Button>
            </Gap>
        </form>
    ),
};

export {
    Primary,
    WithLabel,
    FloatingLabel,
    PrefixSuffix,
    Validation,
};

export default meta;
