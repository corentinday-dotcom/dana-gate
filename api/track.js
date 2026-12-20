export default function handler(req, res) {
  // Optional tracking endpoint - does nothing for now
  if (req.method === 'POST') {
    return res.status(200).json({ ok: true });
  }
  return res.status(200).json({ ok: true });
}
