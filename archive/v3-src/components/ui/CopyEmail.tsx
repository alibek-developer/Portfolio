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
    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
      <a ref={link} href={`mailto:${email}`} className="break-all font-display text-[clamp(1.6rem,4.4vw,3.6rem)] leading-tight underline decoration-brass decoration-[3px] underline-offset-[0.18em] hover:decoration-fg">
        {email}
      </a>
      <button type="button" onClick={onCopy} className="min-h-12 cursor-pointer rounded-[4px] border border-fg/60 px-6 text-base font-medium transition-colors hover:bg-fg hover:text-bg">
        {copy}
      </button>
      <p role="status" className="min-h-6 w-full text-base">{message}</p>
    </div>
  );
}
