import type { Icon } from "@phosphor-icons/react";

// The tinted contact circle from the Shared SMS app: the reviewer's initials
// when we have their real name, otherwise an icon for what the review is about.
// No stock photos here, since they'd read as pictures of the actual reviewers.
export function ReviewerAvatar({ name, icon: Icon }: { name?: string; icon: Icon }) {
  const words = name?.trim().split(/\s+/) ?? [];
  const initials = [words[0], words.length > 1 ? words[words.length - 1] : ""].map((w) => w?.[0] ?? "").join("");
  return (
    <span
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/10 font-display text-small font-bold text-brand-strong"
    >
      {initials ? initials.toUpperCase() : <Icon size={22} weight="duotone" />}
    </span>
  );
}
