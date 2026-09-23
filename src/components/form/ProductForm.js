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

/* ======================
   FORM
====================== */

const FORM = "product";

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
  { label: "Cabinets", value: "cabinets" },
  { label: "Shelves", value: "shelves" },
  { label: "Ottomans", value: "ottomans" }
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
   DEFAULT VALUES (IMPORTANT FOR EDIT)
====================== */

const defaultValues = {
  name: "",
  brand: "",
  shortDescription: "",
  description: "",

  category: "",
  subCategory: "",

  tags: [],
  features: [],

  price: "",
  promo: "",
  currency: "",

  color: "",
  material: "",
  finish: "",

  dimensions: {
    width: "",
    height: "",
    depth: ""
  },

  stock: "",
  sold: "",
  status: "",

  shipping: {
    time: "",
    fee: "",
    freeShipping: false
  },

  featured: false,
  trending: false,

  images: []
};

/* ======================
   COMPONENT
====================== */

export default function ProductForm({
  onSubmit,
  initialValues = {},
  mode = "create"
} = {}) {

  const isEdit = mode === "edit";

  const mergedInitialValues = {
    ...defaultValues,
    ...initialValues,

    dimensions: {
      ...defaultValues.dimensions,
      ...(initialValues.dimensions || {})
    },

    shipping: {
      ...defaultValues.shipping,
      ...(initialValues.shipping || {})
    }
  };

  return Form(
    {
      name: FORM,

      initialValues: mergedInitialValues,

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

      ImageUploader({
        form: FORM,
        name: "images"
      })
    ),

    /* ======================
       BASIC INFO
    ====================== */

    FormSection(
      { title: "Basic Information" },

      FormGrid(
        { cols: 2 },

        Field(
          {
            form: FORM,
            name: "name",
            label: "Product Name",
            required: true
          },
          TextInput({
            form: FORM,
            name: "name",
            placeholder: "Enter product name"
          })
        ),

        Field(
          {
            form: FORM,
            name: "brand",
            label: "Brand"
          },
          TextInput({
            form: FORM,
            name: "brand",
            placeholder: "Brand"
          })
        )
      ),

      Field(
        {
          form: FORM,
          name: "shortDescription",
          label: "Short Description"
        },
        TextInput({
          form: FORM,
          name: "shortDescription"
        })
      ),

      Field(
        {
          form: FORM,
          name: "description",
          label: "Description"
        },
        TextArea({
          form: FORM,
          name: "description"
        })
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
          Select({
            form: FORM,
            name: "category",
            options: categoryOptions,
            placeholder: "Select category"
          })
        ),

        Field(
          { form: FORM, name: "subCategory", label: "Sub Category" },
          Select({
            form: FORM,
            name: "subCategory",
            options: subCategoryOptions,
            placeholder: "Select sub category"
          })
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
          { form: FORM, name: "price", label: "Price", required: true },
          TextInput({
            type: "number",
            form: FORM,
            name: "price"
          })
        ),

        Field(
          { form: FORM, name: "promo", label: "Promo Price" },
          TextInput({
            type: "number",
            form: FORM,
            name: "promo"
          })
        ),

        Field(
          { form: FORM, name: "currency", label: "Currency" },
          Select({
            form: FORM,
            name: "currency",
            options: currencyOptions,
            placeholder: "Select currency"
          })
        )
      )
    ),

    /* ======================
       PRODUCT DETAILS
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
       DIMENSIONS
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
          Select({
            form: FORM,
            name: "status",
            options: statusOptions,
            placeholder: "Select status"
          })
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
          TextInput({
            form: FORM,
            name: "shipping.time",
            type: "date"
          })
        ),

        Field(
          { form: FORM, name: "shipping.fee", label: "Fee" },
          TextInput({
            type: "number",
            form: FORM,
            name: "shipping.fee"
          })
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

      CheckboxInput({
        form: FORM,
        name: "featured",
        label: "Featured Product"
      }),

      CheckboxInput({
        form: FORM,
        name: "trending",
        label: "Trending Product"
      })
    ),

    /* ======================
       ACTIONS
    ====================== */

    FormSection(
      { title: "Actions" },

      PrimaryButton(
        {
          type: "submit",
          className: "product-submit-btn"
        },

        isEdit ? "Update Product" : "Save Product"
      )
    )
  );
}