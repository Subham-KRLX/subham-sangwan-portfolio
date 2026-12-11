"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Select the address above to copy it");
    }
  };
  return (
    <>
      <button type="button" className="button button-quiet" onClick={copy}>Copy address</button>
      <span role="status" className="copied">{message}</span>
    </>
  );
}
