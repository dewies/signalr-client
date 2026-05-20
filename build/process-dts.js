// Strips members marked with @internal from .d.ts files
const fs = require("fs");
const path = require("path");

const dtsDir = path.resolve(__dirname, "..", "dist", "esm");

fs.readdirSync(dtsDir).filter(f => f.endsWith(".d.ts")).forEach(file => {
    const filePath = path.join(dtsDir, file);
    let content = fs.readFileSync(filePath, "utf8");
    // Remove lines preceded by a /** @internal */ comment
    content = content.replace(/\s*\/\*\*\s*@internal\s*\*\/\s*\n.*\n/g, "\n");
    fs.writeFileSync(filePath, content, "utf8");
});

console.log("Processed .d.ts files in", dtsDir);
