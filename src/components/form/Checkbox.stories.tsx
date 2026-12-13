import React, { useCallback, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../styled-system/css";
import { Checkbox } from "./Checkbox";

const meta: Meta = {
    title: "Components/Form/Checkbox",
    component: Checkbox,
    tags: ["autodocs", "form"],
    argTypes: {
        color: {
            control: {
                type: "color",
            },
        },
        defaultChecked: {
            control: {
                type: "boolean",
            },
        },
        checked: {
            control: {
                type: "boolean",
            },
        },
        disabled: {
            control: {
                type: "boolean",
            },
        },
        readOnly: {
            control: {
                type: "boolean",
            },
        },
        error: {
            control: {
                type: "boolean",
            },
        },
        onChange: {
            action: "onChange",
        },
    },
    args: {
        children: "Check me",
    },
};

type Story = StoryObj<typeof Checkbox>;

const Primary: Story = {};

// `--color` on the checkbox itself is the supported way to recolor it — note it has to land on
// the label (via className), not on the inner input, which is where a `style` prop would go
const blueClass = css({ "--color": "token(colors.blue5)" });
const greenClass = css({ "--color": "token(colors.green1)" });

const AllAtOnce: Story = {
    render: (args) => {
        const [v, setV] = useState(false);
        const handleToggle = useCallback(() => { setV((prevV) => !prevV); }, []);

        return (
            <>
                <div>Red (deprecated prop):</div>
                <Checkbox {...args} color={"red"} />
                <div>Blue (--color via className):</div>
                <Checkbox {...args} className={blueClass} />
                <div>Green (--color via className):</div>
                <Checkbox {...args} className={greenClass} />
                <div>Always controlled: (checked: {String(v)})</div>
                <Checkbox {...args} checked={v} onChange={handleToggle} />
                <div>Always disabled:</div>
                <Checkbox {...args} disabled={true} />
                <div>Always read-only:</div>
                <Checkbox {...args} readOnly={true} />
            </>
        );
    },
    args: {
        defaultChecked: true,
    },
};

export {
    Primary,
    AllAtOnce,
};

export default meta;
