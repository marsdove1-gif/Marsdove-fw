import {_$} from './helpers/dom.js';

export default function A(
  props = {},
  ...children
) {
  return _$(
    "a",
    props,
    ...children
  );
}