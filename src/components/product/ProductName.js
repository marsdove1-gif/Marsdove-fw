import Title from '../typography/Title.js';
import Div from '../Div.js';


export default function ProductName({
  className ="",
  level = 3
}={},product){
 return Title({ level,
    className:"product-name "+className,
 }, product.name)
 
}