#!/usr/bin/env node

import fs from "fs";
import path from "path";
import {fileURLToPath} from "url";

const {default: packageJson} = await import("../package.json", {with: {type: "json"}});
const version = packageJson.version;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const constantsContent = `export const APP_VERSION = "${version}";\n`;

fs.writeFileSync(path.resolve(__dirname, "../src/config/version.ts"), constantsContent);
console.log(`Updated APP_VERSION to ${version} in version.ts`);
