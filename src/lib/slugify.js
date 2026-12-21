const allowed = "abcdefghijklmnopqrstuvwxyz0123456789 -";

export const slugify = (text) => {
  if (!text) return undefined;

  return text
    .toLowerCase()
    .split("")
    .filter((char) => allowed.includes(char))
    .join("")
    .split(" ")
    .filter(Boolean)
    .join("-");
};
