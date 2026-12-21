import { defineConfig } from "vitest/config"; import path from "path";
export default defineConfig({esbuild:{jsx:"automatic"},resolve:{alias:{"@":path.resolve(__dirname)}},
 test:{environment:"jsdom",include:["tests/**/*.test.tsx"],setupFiles:["tests/setup.ts"],env:{NEXT_PUBLIC_DELIVERY_DAYS:"Tuesday,Friday"}}});
