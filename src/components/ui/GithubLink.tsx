"use client";

import Icon from "@/components/ui/Icon";

type Props = {
  url: string;
};

export default function GithubLink({ url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="opacity-60 hover:opacity-100 transition-opacity duration-200 text-[#5f5f63] hover:text-[#1d1d1f] cursor-pointer"
      title="View on GitHub"
    >
      <Icon icon="lucide:github" width="18" height="18" />
    </a>
  );
}
