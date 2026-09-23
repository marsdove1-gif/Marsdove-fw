import Form from "./Form.js";

import Field from "./Field.js";
import FormGrid from "./FormGrid.js";
import FormSection from "./FormSection.js";

import ArrayField from "./ArrayField.js";
import ImageUploader from "./ImageUploader.js";

import TextInput from "./inputs/TextInput.js";
import CheckboxInput from "./inputs/CheckboxInput.js";
import TextArea from "./inputs/TextArea.js";
import Select from "./Select.js";

import PrimaryButton from "../buttons/PrimaryButton.js";
import { validators } from "../../plugins/ecommerce/state/validators/forms.js";

const FORM = "product-edit";

/* ======================
   OPTIONS
====================== */

const categoryOptions = [
  { label: "Furniture", value: "furniture" },
  { label: "Living Room", value: "living-room" },
  { label: "Bedroom", value: "bedroom" },
  { label: "Dining", value: "dining" },
  { label: "Office", value: "office" },
  { label: "Outdoor", value: "outdoor" },
  { label: "Decor", value: "decor" }
];

const subCategoryOptions = [
  { label: "Sofas", value: "sofas" },
  { label: "Sectionals", value: "sectionals" },
  { label: "Chairs", value: "chairs" },
  { label: "Tables", value: "tables" },
  { label: "Beds", value: "beds" },
  { label: "Wardrobes", value: "wardrobes" },
  { label: "TV Stands", value: "tv-stands" },
  { label: "Cabinets", value: "cabinets" }
];

const currencyOptions = [
  { label: "NGN", value: "NGN" },
  { label: "USD", value: "USD" },
  { label: "EUR", value: "EUR" }
];

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Draft", value: "draft" },
  { label: "Archived", value: "archived" }
];

/* ======================
   COMPONENT
====================== */

export default function EditProductForm({
  initialValues = {},
  onSubmit
}) {
  return Form(
    {
      name: FORM,

      initialValues,

      validators: {
        name: [validators.required],
        price: [validators.required],
        images: [validators.required]
      },

      onSubmit
    },
    
    
    /* ======================
       IMAGES
    ====================== */


    FormSection(
      { title: "Images" },
      ImageUploader({ form: FORM, name: "images" })
    ),

    /* ======================
       BASIC INFO
    ====================== */

    FormSection(
      { title: "Basic Information" },

      FormGrid(
        { cols: 2 },

        Field(
          { form: FORM, name: "name", label: "Product Name" },
          TextInput({ form: FORM, name: "name" })
        ),

        Field(
          { form: FORM, name: "brand", label: "Brand" },
          TextInput({ form: FORM, name: "brand" })
        )
      ),

      Field(
        { form: FORM, name: "shortDescription", label: "Short Description" },
        TextInput({ form: FORM, name: "shortDescription" })
      ),

      Field(
        { form: FORM, name: "description", label: "Description" },
        TextArea({ form: FORM, name: "description" })
      )
    ),

    /* ======================
       CLASSIFICATION
    ====================== */

    FormSection(
      { title: "Classification" },

      FormGrid(
        { cols: 2 },

        Field(
          { form: FORM, name: "category", label: "Category" },
          Select({ form: FORM, name: "category", options: categoryOptions })
        ),

        Field(
          { form: FORM, name: "subCategory", label: "Sub Category" },
          Select({ form: FORM, name: "subCategory", options: subCategoryOptions })
        )
      ),

      ArrayField({ form: FORM, name: "tags", label: "Tags" }),
      ArrayField({ form: FORM, name: "features", label: "Features" })
    ),

    /* ======================
       PRICING
    ====================== */

    FormSection(
      { title: "Pricing" },

      FormGrid(
        { cols: 3 },

        Field(
          { form: FORM, name: "price", label: "Price" },
          TextInput({ type: "number", form: FORM, name: "price" })
        ),

        Field(
          { form: FORM, name: "promo", label: "Promo Price" },
          TextInput({ type: "number", form: FORM, name: "promo" })
        ),

        Field(
          { form: FORM, name: "currency", label: "Currency" },
          Select({ form: FORM, name: "currency", options: currencyOptions })
        )
      )
    ),

    /* ======================
       DETAILS
    ====================== */

    FormSection(
      { title: "Product Details" },

      FormGrid(
        { cols: 3 },

        Field(
          { form: FORM, name: "color", label: "Color" },
          TextInput({ form: FORM, name: "color", type: "color" })
        ),

        Field(
          { form: FORM, name: "material", label: "Material" },
          TextInput({ form: FORM, name: "material" })
        ),

        Field(
          { form: FORM, name: "finish", label: "Finish" },
          TextInput({ form: FORM, name: "finish" })
        )
      )
    ),

    /* ======================
       DIMENSIONS (FLAT KEYS)
    ====================== */

    FormSection(
      { title: "Dimensions" },

      FormGrid(
        { cols: 3 },

        Field(
          { form: FORM, name: "dimensions.width", label: "Width" },
          TextInput({ form: FORM, name: "dimensions.width" })
        ),

        Field(
          { form: FORM, name: "dimensions.height", label: "Height" },
          TextInput({ form: FORM, name: "dimensions.height" })
        ),

        Field(
          { form: FORM, name: "dimensions.depth", label: "Depth" },
          TextInput({ form: FORM, name: "dimensions.depth" })
        )
      )
    ),

    /* ======================
       INVENTORY
    ====================== */

    FormSection(
      { title: "Inventory" },

      FormGrid(
        { cols: 3 },

        Field(
          { form: FORM, name: "stock", label: "Stock" },
          TextInput({ type: "number", form: FORM, name: "stock" })
        ),

        Field(
          { form: FORM, name: "sold", label: "Sold" },
          TextInput({ type: "number", form: FORM, name: "sold" })
        ),

        Field(
          { form: FORM, name: "status", label: "Status" },
          Select({ form: FORM, name: "status", options: statusOptions })
        )
      )
    ),

    /* ======================
       SHIPPING
    ====================== */

    FormSection(
      { title: "Shipping" },

      FormGrid(
        { cols: 2 },

        Field(
          { form: FORM, name: "shipping.time", label: "Delivery Time" },
          TextInput({ form: FORM, name: "shipping.time", type: "date" })
        ),

        Field(
          { form: FORM, name: "shipping.fee", label: "Fee" },
          TextInput({ form: FORM, name: "shipping.fee", type: "number" })
        )
      ),

      CheckboxInput({
        form: FORM,
        name: "shipping.freeShipping",
        label: "Free Shipping"
      })
    ),

    /* ======================
       META
    ====================== */

    FormSection(
      { title: "Meta" },

      CheckboxInput({ form: FORM, name: "featured", label: "Featured" }),
      CheckboxInput({ form: FORM, name: "trending", label: "Trending" })
    ),

    /* ======================
       ACTIONS
    ====================== */

    FormSection(
      { title: "Actions" },

      PrimaryButton(
        { type: "submit" },
        "Update Product"
      )
    )
  );
}