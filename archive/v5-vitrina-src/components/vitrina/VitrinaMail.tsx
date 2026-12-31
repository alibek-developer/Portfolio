"use client";

import { useState } from "react";
import { Check, Copy, EnvelopeSimple } from "@phosphor-icons/react";

export function VitrinaMail({ email, copy }: { email: string; copy: { write: string; copy: string; copied: string; failed: string } }) {
  const [state, setState] = useState<"" | "copied" | "failed">("");
  const onCopy = () => navigator.clipboard.writeText(email).then(() => setState("copied"), () => setState("failed"));
  return (
    <>
      <a href={`mailto:${email}`} className="v-mail">{email}</a>
      <div className="v-actions">
        <a href={`mailto:${email}`} className="v-btn"><EnvelopeSimple size={22} weight="light" />{copy.write}</a>
        <button type="button" onClick={onCopy} className="v-btn v-btn-quiet">{state === "copied" ? <Check size={22} weight="light" /> : <Copy size={22} weight="light" />}{state === "copied" ? copy.copied : copy.copy}</button>
      </div>
      <p role="status" className="v-status">{state === "failed" ? copy.failed : ""}</p>
    </>
  );
}
