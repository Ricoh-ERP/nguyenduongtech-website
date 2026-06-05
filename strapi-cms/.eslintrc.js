"use strict";

module.exports = {
  extends: ["@strapi/eslint-config/back/typescript"],
  parserOptions: {
    project: "./tsconfig.json",
  },
  rules: {
    "no-unused-vars": "warn",
    "no-undef": "error",
  },
};
