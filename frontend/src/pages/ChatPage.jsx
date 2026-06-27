import { useEffect, useState } from "react";
import { MessageCircleMore, Users } from "lucide-react";
import AppShell from "../components/AppShell.jsx";
import MessageComposer from "../components/MessageComposer.jsx";
import { apiRequest } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

function getParticipantName(message, currentUserId, t) {
  if (message.sender?.fullName) return message.sender.fullName;
  return message.sender === currentUserId ? t("chat.you") : t("chat.participant");
}

export default function ChatPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [studentId, setStudentId] = useState("");

  useEffect(() => {
    apiRequest("/students")
      .then((result) => {
        setStudents(result);
        if (result[0]?._id) {
          setStudentId(result[0]._id);
        }
      })
      .catch((requestError) => setError(requestError.message));
  }, []);

  useEffect(() => {
    if (!studentId) return;

    apiRequest(`/messages?studentId=${studentId}`)
      .then(setMessages)
      .catch((requestError) => setError(requestError.message));
  }, [studentId]);

  async function handleSend(content) {
    if (!studentId) return;
    const selectedStudent = students.find((student) => student._id === studentId);
    const resolvedParentId = selectedStudent?.parent?._id || selectedStudent?.parent || user?.id;
    const resolvedProfessorId =
      user?.role === "professor" ? user.id : selectedStudent?.grades?.[0]?.professor;

    const payload = {
      student: studentId,
      parent: resolvedParentId,
      professor: resolvedProfessorId,
      content
    };

    try {
      const message = await apiRequest("/messages", {
        method: "POST",
        body: payload
      });
      setMessages((current) => [...current, message]);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <AppShell title={t("chat.title")} subtitle={t("chat.subtitle")}>
      <div className="grid gap-5 xl:grid-cols-[0.34fr_0.66fr]">
        <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-lg shadow-slate-100/80">
          <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-slate-950">
            {t("chat.learners")}
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            {t("chat.learnersHint")}
          </p>

          <div className="mt-5 space-y-3">
            {students.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-400">
                {t("chat.noStudents")}
              </div>
            ) : (
              students.map((student) => (
                <button
                  key={student._id}
                  type="button"
                  onClick={() => setStudentId(student._id)}
                  className={`w-full rounded-[24px] border p-4 text-left transition ${
                    studentId === student._id
                      ? "border-cyan-200 bg-cyan-50"
                      : "border-slate-100 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <p className="font-semibold text-slate-950">{student.fullName}</p>
                  <p className="mt-1 text-sm text-slate-500">{student.className}</p>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-lg shadow-slate-100/80">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-slate-950">
                {t("chat.thread")}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {t("chat.threadHint")}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-950 p-3 text-cyan-200">
              <MessageCircleMore size={18} />
            </div>
          </div>

          {error ? <p className="mt-4 text-sm text-rose-500">{error}</p> : null}

          <div className="mt-5 rounded-[24px] bg-slate-50 p-4">
              <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
                <Users size={15} className="text-cyan-700" />
                <span>{t("chat.space")}</span>
              </div>

            <div className="max-h-[420px] space-y-3 overflow-y-auto pr-2">
              {messages.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-400">
                  {t("chat.noMessages")}
                </div>
              ) : (
                messages.map((message) => {
                  const isCurrentUser =
                    message.sender?._id === user?.id || message.sender === user?.id;

                  return (
                    <div
                      key={message._id}
                      className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-[24px] px-4 py-3 ${
                          isCurrentUser
                            ? "bg-slate-950 text-white"
                            : "bg-white text-slate-700"
                        }`}
                      >
                        <p
                          className={`text-xs uppercase tracking-[0.2em] ${
                            isCurrentUser ? "text-cyan-200" : "text-slate-400"
                          }`}
                        >
                          {isCurrentUser ? t("chat.you") : getParticipantName(message, user?.id, t)}
                        </p>
                        <p className="mt-2 text-sm leading-6">{message.content}</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <MessageComposer onSend={handleSend} />
        </div>
      </div>
    </AppShell>
  );
}
