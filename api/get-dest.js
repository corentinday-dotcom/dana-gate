export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { slug } = req.body || {};

  // Simple mapping - only return for "dana"
  if (slug === 'dana') {
    return res.status(200).json({
      url: 'https://www.fanvue.com/danapetrakis',
      id: 'dana-' + Date.now()
    });
  }

  return res.status(404).json({ error: 'Not found' });
}
