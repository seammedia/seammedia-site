import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Seam Media marketing packages and weekly pricing, plus GST.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export default async function Image() {
  const file = path.join(process.cwd(), "public/images/marketing-packages-sm.jpg");
  return new Response(new Uint8Array(await readFile(file)), {
    headers: { "Content-Type": contentType },
  });
}
