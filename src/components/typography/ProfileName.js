import Title from "./Title.js";

export default function ProfileName({
  text = "",
  level = 3,
  className = ""
} = {}) {
  return Title(
    {
      level,
      className: `
        profile-name
        ${className}
      `.trim()
    },
    text
  );
}