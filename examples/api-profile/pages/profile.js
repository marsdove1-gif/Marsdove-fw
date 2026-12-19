import { Div, Heading, Paragraph, Button } from "../../../src/index.js";
import { users } from "../services/user.service.js";

export async function ProfilePage({ params }) {
  const user = await users.get(params.userId);

  return Div({ className: "profile" },
    Heading({ level: 1 }, user.name),
    Paragraph({}, `@${user.username}`),
    Paragraph({}, user.email),
    Paragraph({}, user.address?.city || "Location unavailable"),
    Button({ onClick: () => alert(`Contact ${user.name}`) }, "Contact")
  );
}
