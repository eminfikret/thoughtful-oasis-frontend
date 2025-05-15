import { create } from "twrnc";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const theme = require("../tailwind.config.js").theme;
const tw = create({theme});

export default tw;
