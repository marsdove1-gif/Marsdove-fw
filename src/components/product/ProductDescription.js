import Paragraph from "../typography/Paragraph.js"

export default function ProductDescription({},product){
  



return Paragraph({
      className:"product-description",
      
    },
      product.shortDescription
    )
    
}