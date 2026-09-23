import {_$} from '../helpers/dom.js';


export default function Label({
  htmlFor,
  className
},...label){
  
  return _$("label",{
    htmlFor,
    className,
  },...label)
}