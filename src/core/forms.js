import { Events } from "./events.js";

const forms = new Map();

function clone(value) {
  if (value === undefined) return undefined;
  return typeof structuredClone === "function" ? structuredClone(value) : JSON.parse(JSON.stringify(value));
}

function create(name, options = {}) {
  if (forms.has(name)) return forms.get(name);
  const model = {
    name,
    values: clone(options.initialValues || {}),
    initialValues: clone(options.initialValues || {}),
    validators: options.validators || {},
    errors: {},
    touched: {},
    subscribers: new Set()
  };
  forms.set(name, model);
  return model;
}

function get(name) { return forms.get(name) || create(name); }
function has(name) { return forms.has(name); }
function remove(name) { return forms.delete(name); }
function getValue(name, field) { return get(name).values?.[field]; }
function setValue(name, field, value) {
  const model = get(name);
  model.values[field] = value;
  model.touched[field] = true;
  model.subscribers.forEach(fn => fn(value, model));
  Events.emit(`form:${name}:${field}`, value);
  return value;
}
function setError(name, field, message) {
  const model = get(name);
  if (message) model.errors[field] = message;
  else delete model.errors[field];
  model.subscribers.forEach(fn => fn(model.values[field], model));
}
function validate(name) {
  const model = get(name);
  model.errors = {};
  Object.entries(model.validators).forEach(([field, rules]) => {
    for (const rule of [].concat(rules || [])) {
      if (typeof rule !== "function") continue;
      const result = rule(model.values[field], model.values);
      if (result !== true && result) { model.errors[field] = result; break; }
    }
  });
  model.subscribers.forEach(fn => fn(undefined, model));
  return Object.keys(model.errors).length === 0;
}
function subscribe(name, callback) { const model = get(name); model.subscribers.add(callback); return () => model.subscribers.delete(callback); }
function watch(name, field, callback) { return Events.on(`form:${name}:${field}`, callback); }
function reset(name, values) {
  if (name === undefined || name === null || name === "") {
    forms.forEach(model => {
      model.values = clone(model.initialValues);
      model.errors = {};
      model.touched = {};
      model.subscribers.forEach(fn => fn(undefined, model));
    });
    return;
  }
  const model = get(name);
  model.values = clone(values ?? model.initialValues);
  model.errors = {};
  model.touched = {};
  model.subscribers.forEach(fn => fn(undefined, model));
}
async function submit(name, onSubmit) {
  const model = get(name);
  if (!validate(name)) return { ok: false, errors: clone(model.errors), values: clone(model.values) };
  const result = await onSubmit?.(clone(model.values), model);
  return { ok: true, values: clone(model.values), result };
}

export const formStore = { create, get, has, remove, getValue, setValue, setError, validate, subscribe, watch, reset, submit };
