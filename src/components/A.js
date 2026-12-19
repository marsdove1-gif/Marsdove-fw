import {_$} from '../utils/dom.js';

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