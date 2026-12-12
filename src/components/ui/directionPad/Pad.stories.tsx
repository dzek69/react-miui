import React, { useCallback, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { css } from "../../../styled-system/css";
import { DirectionPad } from "./Pad";

const meta: Meta<typeof DirectionPad> = {
    title: "UI/DirectionPad",
    component: DirectionPad,
    tags: ["autodocs"],
};

type Story = StoryObj<typeof DirectionPad>;

/**
 * Basic usage of the DirectionPad component with all direction buttons and a middle button.
 * This example shows which button was last clicked.
 */
const Default: Story = {
    render: () => {
        const [lastClick, setLastClick] = useState("<none>");

        const handleLeftClick = useCallback(() => {
            setLastClick("left");
        }, []);

        const handleRightClick = useCallback(() => {
            setLastClick("right");
        }, []);

        const handleUpClick = useCallback(() => {
            setLastClick("up");
        }, []);

        const handleDownClick = useCallback(() => {
            setLastClick("down");
        }, []);

        const handleMiddleClick = useCallback(() => {
            setLastClick("res");
        }, []);

        return (
            <>
                <DirectionPad
                    onLeftPress={handleLeftClick}
                    onRightPress={handleRightClick}
                    onUpPress={handleUpClick}
                    onDownPress={handleDownClick}
                    onMiddlePress={handleMiddleClick}
                    middleLabel={"RES"}
                />
                <div style={{ marginTop: "20px", textAlign: "center" }}>
                    Last clicked button: {lastClick}
                </div>
            </>
        );
    },
};

/**
 * A simplified version of the DirectionPad with only horizontal controls (left/right).
 */
const HorizontalOnly: Story = {
    render: () => {
        const [lastClick, setLastClick] = useState("<none>");

        const handleLeftClick = useCallback(() => {
            setLastClick("left");
        }, []);

        const handleRightClick = useCallback(() => {
            setLastClick("right");
        }, []);

        const handleMiddleClick = useCallback(() => {
            setLastClick("middle");
        }, []);

        return (
            <>
                <DirectionPad
                    onLeftPress={handleLeftClick}
                    onRightPress={handleRightClick}
                    onMiddlePress={handleMiddleClick}
                    middleLabel={"OK"}
                />
                <div style={{ marginTop: "20px", textAlign: "center" }}>
                    Last clicked button: {lastClick}
                </div>
            </>
        );
    },
};

// the pad itself and its parts are targeted through the class names the component exposes
// (`DirectionPad.toString()`, `DirectionPadMiddleSelector`, `DirectionPadButtonDotSelector`);
// they are spelled out here because panda can only extract literal selectors
const customPadClass = css({
    "background": "linear-gradient(145deg, #2b3a55, #121826)",
    "borderColor": "#f5a623",
    "borderWidth": "3px",
    "boxShadow": "0 6px 16px rgba(0, 0, 0, 0.35)",
    "& .rm-directionpad__dot": {
        background: "#f5a623",
        width: "8px",
        height: "8px",
    },
    "& .rm-directionpad__middle": {
        color: "#f5a623",
        borderColor: "#f5a623",
        fontWeight: "bold",
    },
});

/**
 * Custom styled variant of DirectionPad, restyled through `className`: the pad's background and
 * border, the dots and the middle button.
 */
const CustomStyled: Story = {
    render: () => {
        const [lastClick, setLastClick] = useState("<none>");

        const handleLeftClick = useCallback(() => {
            setLastClick("left");
        }, []);

        const handleRightClick = useCallback(() => {
            setLastClick("right");
        }, []);

        const handleUpClick = useCallback(() => {
            setLastClick("up");
        }, []);

        const handleDownClick = useCallback(() => {
            setLastClick("down");
        }, []);

        const handleMiddleClick = useCallback(() => {
            setLastClick("middle");
        }, []);

        return (
            <>
                <DirectionPad
                    onLeftPress={handleLeftClick}
                    onRightPress={handleRightClick}
                    onUpPress={handleUpClick}
                    onDownPress={handleDownClick}
                    onMiddlePress={handleMiddleClick}
                    middleLabel={"OK"}
                    className={customPadClass}
                />
                <div style={{ marginTop: "20px", textAlign: "center" }}>
                    Last clicked button: {lastClick}
                </div>
            </>
        );
    },
};

export { Default, HorizontalOnly, CustomStyled };
export default meta;
