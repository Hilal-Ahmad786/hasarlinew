import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method Not Allowed" });

  const { name, phone, city, message } = req.body || {};
  if (!name || !phone) return res.status(400).json({ ok: false, error: "name and phone are required" });

  // In real usage, send to CRM/email here. For now, just log.
  console.log("CONTACT_FORM", { name, phone, city, message, at: new Date().toISOString() });

  return res.status(200).json({ ok: true });
}
