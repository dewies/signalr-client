import resolve from "rollup-plugin-node-resolve";
import commonjs from "rollup-plugin-commonjs";

export default {
  input: "dist/cjs/browser-index.js",
  output: {
    file: "dist/browser/signalr.js",
    format: "umd",
    name: "signalR",
    banner: "/* @license\n * Copyright (c) .NET Foundation. All rights reserved.\n * Licensed under the Apache License, Version 2.0. See License.txt in the project root for license information.\n */",
    sourcemap: true,
  },
  plugins: [
    resolve({
      jsnext: true,
      main: true,
    }),
    commonjs(),
  ],
};
