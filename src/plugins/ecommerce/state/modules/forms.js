import { formStore } from "../../../../framework/forms.js";

export const forms = {
  create(name = "", config = {}) {
    if (!name) return null;
    return formStore.create(name, config);
  },
  get(name = "") { return name ? formStore.get(name) : null; },
  exists(name = "") { return !!name && formStore.has(name); },
  remove(name = "") { return !!name && formStore.remove(name); },
  reset(name) { return formStore.reset(name); },

  setValue(form, field, value) { return formStore.setValue(form, field, value); },
  getValue(form, field) { return formStore.getValue(form, field); },
  setValues(form, values = {}) { Object.entries(values).forEach(([field, value]) => formStore.setValue(form, field, value)); },
  getValues(form) { return formStore.get(form).values || {}; },

  setErrors(form, errors = {}) { const model = formStore.get(form); model.errors = errors; model.subscribers.forEach(fn => fn(undefined, model)); },
  setError(form, field, error = "") { return formStore.setError(form, field, error); },
  getErrors(form) { return formStore.get(form).errors || {}; },
  getError(form, field) { return formStore.get(form).errors?.[field]; },
  clearError(form, field) { return formStore.setError(form, field, null); },
  clearErrors(form) { return this.setErrors(form, {}); },

  isTouched(form, field) { return !!formStore.get(form).touched?.[field]; },
  isDirty(form, field) { return formStore.get(form).values?.[field] !== formStore.get(form).initialValues?.[field]; },

  validateField(form, field) {
    const model = formStore.get(form);
    for (const rule of [].concat(model.validators?.[field] || [])) {
      if (typeof rule !== "function") continue;
      const result = rule(model.values[field], model.values);
      if (result !== true) { formStore.setError(form, field, result); return result; }
    }
    formStore.setError(form, field, null);
    return true;
  },
  validate(form) { return formStore.validate(form); },

  setFeedback(form, type, message) { const model = formStore.get(form); model.feedback = { type, message }; },
  getFeedback(form) { return formStore.get(form).feedback || null; },
  clearFeedback(form) { formStore.get(form).feedback = null; },

  async submit(form, callback) {
    const result = await formStore.submit(form, callback);
    return result.ok;
  },

  watch(form, field, callback) { return formStore.watch(form, field, callback); }
};
