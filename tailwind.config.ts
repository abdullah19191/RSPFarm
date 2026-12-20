import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"],
 theme:{extend:{colors:{forest:"#244B35",cream:"#FAF7F0",beige:"#EDE5D6",gold:"#C69A45",ink:"#292929"},
 fontFamily:{display:["var(--font-display)","Georgia","serif"],body:["var(--font-body)","system-ui","sans-serif"]}}},plugins:[]} satisfies Config;
