import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function MessageComposer({ onSend }) {
  const { t } = useLanguage();
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!message.trim()) return;
    await onSend(message);
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-3">
      <input
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder={t("chat.writeMessage")}
        className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-brand-400"
      />
      <button
        type="submit"
        className="rounded-2xl bg-brand-600 px-5 py-3 font-medium text-white transition hover:bg-brand-700"
      >
        {t("chat.send")}
      </button>
    </form>
  );
}
