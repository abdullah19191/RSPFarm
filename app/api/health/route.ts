import { NextResponse } from "next/server"; import { DELIVERY_DAYS } from "@/lib/catalog";
export const dynamic="force-dynamic";
export async function GET(){return NextResponse.json({orders:"WhatsApp only (no database, no email)",whatsappNumber:process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"923314497788",deliveryDays:DELIVERY_DAYS});}
