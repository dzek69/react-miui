"use strict";

module.exports = {
    collectCoverageFrom: [
        "src/**/*.{mjs,js,jsx,ts,tsx}",
        "!**/*.d.ts",
    ],
    setupFiles: [
        "<rootDir>/test/bootstrap.cjs",
    ],
    testEnvironmentOptions: {
        url: "http://localhost:8080",
    },
    moduleNameMapper: {
        "^(.*).js$": "$1",
    },
    transform: {
        "\\.m?[jt]sx?$": [
            "babel-jest",
            {
                configFile: "./test/babel.config.cjs",
            },
        ],
    },
};

