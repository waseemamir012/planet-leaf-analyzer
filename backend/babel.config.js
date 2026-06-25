// babel.config.js – enable Jest to transform modern syntax and ESM modules
module.exports = {
  presets: [
    [
      "@babel/preset-env",
      {
        targets: { node: "current" },
        // Use built‑ins for Node current version
        useBuiltIns: "usage",
        corejs: 3
      }
    ]
  ]
};
