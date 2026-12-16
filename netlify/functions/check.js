 // Netlify Function: check.js - BACKEND ONLY
// Codes live HERE, NOT in index.html

function checkCode(raw) {
  const c = String(raw || '').trim().toUpperCase().replace(/[\s\-\_]/g, '');
  if (c === 'MAYAMANN') return { kind: 'owner' };
  if (c.startsWith('INSIDER')) return { kind: 'tier', tier: 'INSIDER' };
  if (c.startsWith('ULTIMATE')) return { kind: 'tier', tier: 'ULTIMATE' };
  if (c.startsWith('UGC')) return { kind: 'tier', tier: 'UGC' };
  if (c.startsWith('VIP')) return { kind: 'tier', tier: 'VIP' };
  if (c.startsWith('PRO')) return { kind: 'tier', tier: 'PRO' };
  if (c.startsWith('STARTERUS')) return { kind: 'tier', tier: 'STARTER US' };
  if (c.startsWith('STARTERPH')) return { kind: 'tier', tier: 'STARTER PH' };
  if (c.startsWith('FREE')) return { kind: 'tier', tier: 'FREE' };
  if (c.startsWith('BETA')) return { kind: 'tier', tier: 'BETA PRO' };
  if (c.startsWith('CONTENTCLUB') || c.startsWith('CONTENT')) return { kind: 'monthly', tier: 'CONTENT CLUB' };
  return { kind: 'invalid' };
}
exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(checkCode(body.code)) };
  } catch (e) {
    return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'invalid' }) };
  }
};
