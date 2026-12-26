import { describe, it, expect, vi } from "vitest"; import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import CartProvider, { useCart } from "@/components/CartProvider"; import Header from "@/components/Header"; import BottomBar from "@/components/BottomBar"; import WhyDifferent from "@/components/WhyDifferent";
import Checkout from "@/app/checkout/page"; import Reviews from "@/components/Reviews"; import CartPage from "@/app/cart/page"; import Sent from "@/app/order-sent/page";
const g=globalThis as any; const cart=(l:any[])=>localStorage.setItem("rs-cart",JSON.stringify(l)); const app=(ui:any)=><CartProvider>{ui}</CartProvider>;
const nbsp=(s:string|null)=>(s||"").replace(/\u00a0/g," ");

describe("Issue 6: mobile menu",()=>{
 const open=()=>{const r=render(app(<Header/>)); const d=r.container.querySelector("details") as HTMLDetailsElement; d.open=true; return {r,d};};
 it("closes on outside tap",()=>{const {d}=open(); fireEvent.pointerDown(document.body); expect(d.open).toBe(false);});
 it("stays open when tapping inside the menu",()=>{const {d}=open(); fireEvent.pointerDown(d.querySelector("summary")!); expect(d.open).toBe(true);});
 it("closes on Escape",()=>{const {d}=open(); fireEvent.keyDown(document,{key:"Escape"}); expect(d.open).toBe(false);});
 it("closes when a menu link is tapped",()=>{const {d}=open(); fireEvent.click(d.querySelector("a")!); expect(d.open).toBe(false);});
 it("closes after a route change",()=>{const {r,d}=open(); g.__path="/shop"; r.rerender(app(<Header/>)); expect(d.open).toBe(false);});
 it("desktop nav is still rendered (hidden below md only)",()=>{const {r}=open(); const nav=r.container.querySelector("nav")!; expect(nav.className).toContain("hidden md:flex"); expect(r.container.querySelector("details")!.className).toContain("md:hidden");});
});
describe("Issue 3: mobile bottom bar",()=>{
 it("empty cart: one full-width WhatsApp button",async()=>{const {container}=render(app(<BottomBar/>)); const a=await screen.findByText("Order on WhatsApp"); expect(a.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/923314497788/); expect(container.querySelectorAll("a").length).toBe(1); expect(container.firstElementChild!.className).toContain("md:hidden");});
 it("with items: View cart left (nowrap, price intact), WhatsApp right",async()=>{cart([{id:"egg-12",qty:1},{id:"egg-6",qty:1}]); const {container}=render(app(<BottomBar/>)); await screen.findByText(/items/);
  const links=[...container.querySelectorAll("a")]; expect(links.length).toBe(2); expect(nbsp(links[0].textContent)).toContain("2 items · Rs. 1,748"); expect(links[0].getAttribute("href")).toBe("/cart"); expect(links[0].className).toContain("whitespace-nowrap"); expect(links[1].textContent).toBe("WhatsApp");
  expect(links[0].textContent).toContain("Rs.\u00a01,748");});
 it("is hidden on /checkout",()=>{g.__path="/checkout"; cart([{id:"egg-6",qty:1}]); const {container}=render(app(<BottomBar/>)); expect(container.innerHTML).toBe("");});
});
describe("Issue 4: why our eggs are different",()=>{it("shows the six owner-confirmed facts",()=>{render(<WhyDifferent/>); expect(screen.getByText("Why our eggs are different")).toBeTruthy();
 for(const t of ["Free-roaming hens","Natural grain feed","Clean filtered water","No antibiotics or added hormones","Collected daily","Deep-yellow yolks","Our confirmed feed ingredients include corn (makai), barley (jau), rice and other healthy feed ingredients."]) expect(screen.getByText(t)).toBeTruthy();
 expect(document.body.textContent).not.toMatch(/wheat|bajra|commercial|organic/i); expect(document.querySelectorAll("h3").length).toBe(6);});});
describe("Issues 1 and 5: checkout",()=>{
 const fill=(c:HTMLElement)=>{const set=(n:string,v:string)=>fireEvent.change(c.querySelector(`[name=${n}]`)!,{target:{value:v}}); set("name","Test Customer");set("phone","0300 1234567");set("area","Clifton");set("address","Test address, Clifton Block 5");};
 it("one WhatsApp button, exact label and help text, no email option",async()=>{cart([{id:"egg-12",qty:1},{id:"egg-6",qty:2}]); const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout");
  const subs=container.querySelectorAll("button[type=submit]"); expect(subs.length).toBe(1); expect(nbsp(subs[0].textContent)).toBe("Place order on WhatsApp · Rs. 2,547");
  expect(subs[0].querySelector("span")!.className).toContain("md:hidden"); expect(screen.getByText("WhatsApp opens with your order ready. Press Send to place it.")).toBeTruthy(); expect(document.body.textContent).not.toMatch(/by email|emailed/i);
  expect(screen.getByText("Cash on Delivery")).toBeTruthy();});
 it("mobile summary sits above the form, collapsible, total visible; desktop aside kept",async()=>{cart([{id:"egg-12",qty:1},{id:"egg-6",qty:2}]); const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout");
  const d=container.querySelector("details")!; const sum=d.querySelector("summary")!; expect(d.className).toContain("md:hidden"); expect(nbsp(sum.textContent)).toContain("Order summary (3 items)"); expect(nbsp(sum.textContent)).toContain("Rs. 2,547");
  expect(d.compareDocumentPosition(container.querySelector("input[name=name]")!)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(d.textContent).toContain("6 Desi Eggs × 2"); expect(d.textContent).toContain("Rs. 1,198"); expect(d.textContent).toContain("Subtotal"); expect(nbsp(d.textContent)).toContain("DeliveryRs. 200"); expect(nbsp(d.textContent)).toContain("TotalRs. 2,547");
  const al=container.querySelector("aside")!.classList; expect(al.contains("hidden")&&al.contains("md:block")).toBe(true);});
 it("ordinary order: no delivery-day buttons, no day sent, cart kept, goes to order-sent",async()=>{cart([{id:"egg-30",qty:1}]); const f=vi.fn().mockResolvedValue({ok:true,json:async()=>({ref:"RS-T",waUrl:"https://wa.me/923314497788?text=x",message:"m",total:2199,delivery:null})}); vi.stubGlobal("fetch",f);
  const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout"); expect(screen.queryByText("Tuesday")).toBeNull(); fill(container); fireEvent.submit(container.querySelector("form")!);
  await waitFor(()=>expect(g.__pushed).toBe("/order-sent")); const body=JSON.parse(f.mock.calls[0][1].body); expect(body.deliveryDay).toBeUndefined(); expect(body.phone).toBe("03001234567"); expect(body.lines).toEqual([{id:"egg-30",qty:1}]);
  expect(JSON.parse(localStorage.getItem("rs-cart")!).length).toBe(1); expect(sessionStorage.getItem("rs-order")).toContain("RS-T");});
 it("weekly plan: day buttons shown, blocked without a day, day sent when chosen",async()=>{cart([{id:"plan-dozen",qty:1}]); const f=vi.fn().mockResolvedValue({ok:true,json:async()=>({ref:"RS-P",waUrl:"u",message:"m",total:1149,delivery:0})}); vi.stubGlobal("fetch",f);
  const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout"); expect(screen.getByText("Tuesday")).toBeTruthy(); expect(screen.getByText("Friday")).toBeTruthy(); expect(screen.queryByText("Monday")).toBeNull(); fill(container);
  fireEvent.submit(container.querySelector("form")!); expect(f).not.toHaveBeenCalled(); expect(await screen.findByText("Choose your weekly delivery day")).toBeTruthy();
  fireEvent.click(screen.getByText("Tuesday")); expect(screen.getByText("Tuesday").getAttribute("aria-pressed")).toBe("true"); fireEvent.submit(container.querySelector("form")!);
  await waitFor(()=>expect(g.__pushed).toBe("/order-sent")); expect(JSON.parse(f.mock.calls[0][1].body).deliveryDay).toBe("Tuesday");});
 it("server failure: clear error, WhatsApp fallback link, cart intact, no redirect",async()=>{cart([{id:"egg-6",qty:1}]); vi.stubGlobal("fetch",vi.fn().mockResolvedValue({ok:false,json:async()=>({error:"boom"})}));
  const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout"); fill(container); fireEvent.submit(container.querySelector("form")!);
  const alert=await screen.findByRole("alert"); expect(alert.textContent).toContain("boom"); expect(alert.querySelector("a")!.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/923314497788/); expect(g.__pushed).toBe(""); expect(JSON.parse(localStorage.getItem("rs-cart")!).length).toBe(1);});
});
describe("Issue 1: order-sent page",()=>{
 const order={ref:"RS-T",waUrl:"https://wa.me/923314497788?text=hi",message:"hello",delivery:null,total:599};
 it("shows backup options and number, no false success, clears cart only after confirmation",async()=>{cart([{id:"egg-6",qty:1}]); sessionStorage.setItem("rs-order",JSON.stringify(order)); sessionStorage.setItem("rs-order-opened","RS-T");
  render(app(<Sent/>)); expect(await screen.findByText(/One last step/)).toBeTruthy(); expect(screen.getByText(/isn't placed until you press Send/)).toBeTruthy(); expect(screen.getByText("Open WhatsApp").getAttribute("href")).toBe(order.waUrl);
  expect(screen.getByText("Copy order message")).toBeTruthy(); expect(screen.getByText("+92 331 4497788")).toBeTruthy(); expect(document.body.textContent).not.toMatch(/email/i); expect(JSON.parse(localStorage.getItem("rs-cart")!).length).toBe(1);
  fireEvent.click(screen.getByText("I've sent my order")); await waitFor(()=>expect(JSON.parse(localStorage.getItem("rs-cart")!)).toEqual([]));});
});
describe("Delivery Rs 200 shown before WhatsApp",()=>{
 it("checkout shows Rs. 200 delivery and the final total on the mobile summary and desktop aside",async()=>{cart([{id:"egg-12",qty:1},{id:"egg-6",qty:1}]); const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout");
  const t=nbsp(container.textContent); expect(t).toContain("Delivery"); expect(t).toContain("Rs. 200"); expect(t).toContain("Rs. 1,948"); expect(t).not.toMatch(/depends on your area|before delivery/i);
  expect(nbsp(container.querySelector("aside")!.textContent)).toContain("TotalRs. 1,948");});
 it("Weekly Dozen alone keeps free delivery",async()=>{cart([{id:"plan-dozen",qty:1}]); const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout"); expect(nbsp(container.querySelector("aside")!.textContent)).toContain("DeliveryFree");});
});
describe("Visitor tracking events",()=>{
 const fbq=()=>{const f=vi.fn(); (window as any).fbq=f; return f;};
 it("add to cart sends AddToCart with product and value",async()=>{const f=fbq(); let api:any; const Grab=()=>{api=useCart(); return null;};
  render(<CartProvider><Grab/></CartProvider>); await waitFor(()=>expect(api.ready).toBe(true)); api.add("egg-12",2);
  expect(f).toHaveBeenCalledWith("track","AddToCart",expect.objectContaining({content_ids:["egg-12"],value:2298,currency:"PKR"}),undefined); delete (window as any).fbq;});
 it("checkout sends InitiateCheckout once and Purchase with the order ref when WhatsApp is prepared",async()=>{const f=fbq(); cart([{id:"egg-12",qty:1},{id:"egg-6",qty:1}]);
  vi.stubGlobal("fetch",vi.fn().mockResolvedValue({ok:true,json:async()=>({ref:"RS-X",waUrl:"u",message:"m",total:1948,delivery:200})}));
  const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout");
  await waitFor(()=>expect(f).toHaveBeenCalledWith("track","InitiateCheckout",expect.objectContaining({value:1948,num_items:2}),undefined));
  const set=(n:string,v:string)=>fireEvent.change(container.querySelector(`[name=${n}]`)!,{target:{value:v}}); set("name","Test Customer");set("phone","0300 1234567");set("area","Clifton");set("address","Test address, Clifton Block 5");
  fireEvent.submit(container.querySelector("form")!); await waitFor(()=>expect(g.__pushed).toBe("/order-sent"));
  expect(f).toHaveBeenCalledWith("track","Purchase",expect.objectContaining({value:1948,order_id:"RS-X",currency:"PKR"}),{eventID:"RS-X"});
  expect(f.mock.calls.filter((c:any)=>c[1]==="InitiateCheckout").length).toBe(1); delete (window as any).fbq;});
 it("no tracking scripts or errors when nothing is set up",async()=>{cart([{id:"egg-6",qty:1}]); delete (window as any).fbq; render(app(<Checkout/>)); expect(await screen.findByText("Checkout")).toBeTruthy();});
});

describe("Trust: reviews, Cash on Delivery note, WhatsApp option",()=>{
 it("shop reviews show the three customer reviews",()=>{render(<Reviews/>); expect(screen.getByText("What our customers say")).toBeTruthy(); const q=document.querySelectorAll("blockquote"); expect(q.length).toBe(3);
  expect(q[0].textContent).toContain("2 more trays"); expect(q[1].textContent).toContain("much better than white eggs"); expect(q[2].textContent).toContain("strong mixed feed"); expect(document.body.textContent).not.toMatch(/\u2014/);});
 it("cart shows the Cash on Delivery line under the total and a WhatsApp question link",async()=>{cart([{id:"egg-12",qty:1}]); const {container}=render(app(<CartPage/>)); await screen.findByText("Your cart");
  expect(screen.getByText("Cash on Delivery. No advance payment.")).toBeTruthy(); expect(nbsp(container.textContent)).toContain("Total: Rs. 1,349");
  const a=screen.getByText("Ask us on WhatsApp"); expect(a.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/923314497788\?text=/);});
 it("checkout shows the no-advance note above the form and a WhatsApp order link with the cart and total",async()=>{cart([{id:"egg-12",qty:1},{id:"egg-6",qty:2}]); const {container}=render(app(<Checkout/>)); await screen.findByText("Checkout");
  const note=screen.getByText("No advance payment. Cash on Delivery."); expect(note.compareDocumentPosition(container.querySelector("input[name=name]")!)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  const a=screen.getByText("Send your order on WhatsApp"); const msg=decodeURIComponent(a.getAttribute("href")!.split("text=")[1]);
  expect(msg).toContain("12 Desi Eggs x 1"); expect(msg).toContain("6 Desi Eggs x 2"); expect(nbsp(msg)).toContain("Total with delivery: Rs. 2,547 (Cash on Delivery)");
  expect(container.querySelectorAll("button[type=submit]").length).toBe(1);});
 it("tapping the checkout WhatsApp link is tracked as a Contact event",async()=>{const f=vi.fn(); (window as any).fbq=f; cart([{id:"egg-6",qty:1}]); render(app(<Checkout/>)); await screen.findByText("Checkout");
  fireEvent.click(screen.getByText("Send your order on WhatsApp")); expect(f.mock.calls.some((c:any[])=>c[1]==="Contact"&&c[2]?.content_name==="checkout_order_on_whatsapp")).toBe(true); delete (window as any).fbq;});
});
