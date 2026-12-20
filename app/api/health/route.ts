import { NextResponse } from "next/server"; import { DELIVERY_DAYS } from "@/lib/catalog"; import { businessEmail } from "@/lib/email";
export const dynamic="force-dynamic";
// Shows what is configured (true/false and non-secret values only). Orders need no database.
export async function GET(){return NextResponse.json({emailOrders:!!process.env.RESEND_API_KEY?.trim(),businessEmail:businessEmail(),emailFrom:process.env.EMAIL_FROM?.trim()||"onboarding@resend.dev (default)",
 whatsappNumber:process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"923314497788",deliveryDays:DELIVERY_DAYS,database:"not used"});}
