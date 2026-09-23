export function useField(
  form,
  name,
  bind
) {
  return (
    bind ||

    (
      form && name
        ? `forms.${form}.values.${name}`
        : null
    )
  );
}