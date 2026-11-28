import { defineConfig } from "@remotion/cli/config";
import { BridgeShort } from "./videos/my-short/Bridge";

export const remotion = defineConfig({
  compositions: [
    {
      id: "MyShort",
      component: BridgeShort,
      durationInFrames: 2025,
      fps: 30,
      width: 1080,
      height: 1920,
      defaultProps: {},
    },
  ],
  // Add this webpack override:
  webpackOverride: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.fallback = {
      ...config.resolve.fallback,
      buffer: require.resolve("buffer/"),
    };
    config.plugins = config.plugins || [];
    config.plugins.push(
      new (require("webpack").ProvidePlugin)({
        Buffer: ["buffer", "Buffer"],
      })
    );
    return config;
  },
});