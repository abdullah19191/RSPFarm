// Accepts 03XXXXXXXXX, +923XXXXXXXXX, 923XXXXXXXXX (spaces/dashes ok). Returns 03XXXXXXXXX or null.
export function normalizePk(raw:string){let d=(raw||"").replace(/[\s\-()]/g,"");
 if(d.startsWith("+92"))d="0"+d.slice(3);else if(d.startsWith("0092"))d="0"+d.slice(4);else if(d.startsWith("92")&&d.length===12)d="0"+d.slice(2);
 return /^03\d{9}$/.test(d)?d:null;}
