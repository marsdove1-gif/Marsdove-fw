const modules = [];

export const RuntimeRegistry = {
  register(module) {
    if (!module || modules.includes(module)) return module;
    modules.push(module);
    return module;
  },
  all() { return [...modules]; }
};
