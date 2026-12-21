import { afterEach, vi } from "vitest"; import { cleanup } from "@testing-library/react";
const g=globalThis as any; g.__path="/"; g.__pushed="";
vi.mock("next/navigation",()=>({usePathname:()=>g.__path,useRouter:()=>({push:(p:string)=>{g.__pushed=p;}})}));
afterEach(()=>{cleanup();localStorage.clear();sessionStorage.clear();g.__path="/";g.__pushed="";vi.restoreAllMocks();});
