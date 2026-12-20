export function validateBody(body, rules = {}) {
  const errors = {};
  const value = body && typeof body === "object" && !Array.isArray(body) ? body : {};

  for (const [field, ruleValue] of Object.entries(rules)) {
    const rule = typeof ruleValue === "string" ? { type: ruleValue } : ruleValue || {};
    const current = value[field];
    const missing = current === undefined || current === null || current === "";

    if (rule.required && missing) {
      errors[field] = rule.message || "This field is required.";
      continue;
    }
    if (missing) continue;

    if (rule.type && typeof current !== rule.type) {
      errors[field] = rule.message || `Expected a ${rule.type} value.`;
      continue;
    }
    if (typeof current === "string" && rule.minLength != null && current.length < rule.minLength) {
      errors[field] = rule.message || `Must contain at least ${rule.minLength} characters.`;
      continue;
    }
    if (typeof current === "string" && rule.maxLength != null && current.length > rule.maxLength) {
      errors[field] = rule.message || `Must contain no more than ${rule.maxLength} characters.`;
      continue;
    }
    if (rule.enum && !rule.enum.includes(current)) {
      errors[field] = rule.message || "Value is not allowed.";
      continue;
    }
    if (rule.pattern && typeof current === "string" && !new RegExp(rule.pattern).test(current)) {
      errors[field] = rule.message || "Invalid format.";
    }
  }

  return { valid: Object.keys(errors).length === 0, errors, value };
}
