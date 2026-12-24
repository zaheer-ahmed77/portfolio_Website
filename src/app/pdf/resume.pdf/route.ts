import { RESUME_PDF_BASE64 } from "./resume-data";

export const dynamic = "force-static";

export function GET() {
  const pdf = Buffer.from(RESUME_PDF_BASE64, "base64");
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Zaheer_Ahmed_Resume.pdf"',
      "Content-Length": String(pdf.length),
      "Cache-Control": "public, max-age=86400",
    },
  });
}
