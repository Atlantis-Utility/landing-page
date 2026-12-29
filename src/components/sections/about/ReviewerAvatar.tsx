// Drawn stand-in avatars for reviewers. Illustrations on purpose: a stock photo
// beside a real review would look like a picture of the person who wrote it.

const looks = [
  { bg: "#ffd9c7", skin: "#f1c3a0", hair: "#3b2a22", top: "#c43000", style: "short" },
  { bg: "#fde7b8", skin: "#a86f4b", hair: "#1f1714", top: "#2f5d62", style: "bun" },
  { bg: "#d9e6e4", skin: "#e8b48f", hair: "#8a4b22", top: "#f3a600", style: "long" },
  { bg: "#e9dff0", skin: "#7b4d34", hair: "#17110f", top: "#d56d00", style: "short" },
  { bg: "#dce5f3", skin: "#f4cfb2", hair: "#b98237", top: "#41506b", style: "long" },
  { bg: "#e3ead4", skin: "#d39c74", hair: "#4a4a4a", top: "#7a2e12", style: "bun" },
] as const;

export function ReviewerAvatar({ index }: { index: number }) {
  const { bg, skin, hair, top, style } = looks[index % looks.length];
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-11 shrink-0 rounded-full">
      <rect width="48" height="48" fill={bg} />
      {style === "long" && <path d="M13 21a11 11 0 0 1 22 0v14H13z" fill={hair} />}
      {style === "bun" && <circle cx="24" cy="8" r="4.5" fill={hair} />}
      <path d="M7 50c0-10 7-15 17-15s17 5 17 15z" fill={top} />
      <path d="M20 28h8v8a4 4 0 0 1-8 0z" fill={skin} />
      <circle cx="24" cy="22" r="9" fill={skin} />
      <path d="M14.5 21c0-7 4-10.500 9.500-10.500s9.500 3.500 9.500 10.500c-3-1-5-3-6-5-3 3-8 4.500-13 5z" fill={hair} />
    </svg>
  );
}
