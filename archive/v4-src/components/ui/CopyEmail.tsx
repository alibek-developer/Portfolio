"use client";

import { useEffect, useRef, useState } from "react";

type Props = { email: string; copy: string; copied: string; fallback: string };

export function CopyEmail({ email, copy, copied, fallback }: Props) {
  const link = useRef<HTMLAnchorElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => setMessage(""), 9000);
    return () => window.clearTimeout(id);
  }, [message]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage(copied);
      // the story answers: the visitor's star fills the empty place
      window.dispatchEvent(new Event("story:fill"));
    } catch {
      // No clipboard access: select the address so it can be copied by hand.
      if (link.current) window.getSelection()?.selectAllChildren(link.current);
      setMessage(fallback);
    }
  };

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-5">
      <a ref={link} href={`mailto:${email}`} className="break-all font-display text-[clamp(1.4rem,2.9vw,2.75rem)] leading-tight underline decoration-fg decoration-2 underline-offset-[0.18em] ">
        {email}
      </a>
      <button type="button" onClick={onCopy} className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-[2px] border border-fg/60 px-6 text-base font-medium transition-colors hover:bg-fg hover:text-bg">
        <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M3 5.500h18v13H3zM3 6l9 7 9-7" />
        </svg>
        {copy}
      </button>
      <p role="status" className="min-h-6 w-full text-base">{message}</p>
    </div>
  );
}
