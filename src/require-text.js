function requireText(value, label) {
  const text = String(value ?? '').trim();
  if (!text) {
    throw new Error(`${label} cannot be empty`);
  }
  return text;
}

module.exports = { requireText };
