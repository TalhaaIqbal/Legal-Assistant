"use client";
import { useState } from "react";
import { legalApi, ChatMessage } from "../lib/api";

const TOPICS = [
  "Contracts",
  "Tenant Rights",
  "Employment Law",
  "Criminal Matters",
  "Family Law",
  "Business Disputes",
];

const TIPS = [
  { icon: "§", label: "Legal jargon?", tip: "We'll translate it." },
  { icon: "✎", label: "Got a contract?", tip: "Describe the clause." },
  { icon: "?", label: "Not sure if it's legal?", tip: "Just ask." },
];

function CornerAccent({ pos }: { pos: "tl" | "br" }) {
  return (
    <div
      className={`absolute w-3 h-3 border-[#c9a84c] border-solid ${pos === "tl" ? "top-[-1px] left-[-1px] border-t-2 border-l-2" : "bottom-[-1px] right-[-1px] border-b-2 border-r-2"}`}
    />
  );
}

function SectionLabel({ number, text }: { number: string; text: string }) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <div className="w-7 h-7 border border-[#c9a84c] flex items-center justify-center text-sm text-[#c9a84c] italic">
        {number}
      </div>
      <div className="text-sm tracking-widest text-[#9a8a5a] uppercase">{text}</div>
      <div className="flex-1 h-px bg-[#2a2010]" />
    </div>
  );
}

function LoadingDots() {
  return (
    <span className="inline-flex gap-1 items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1 h-1 rounded-full bg-[#c9a84c] animate-pulse"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </span>
  );
}

export default function Home() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const handleAsk = async () => {
    if (!question.trim()) return;
    
    setLoading(true);
    setAnswer("");
    setError("");
    
    try {
      const response = await legalApi.askQuestion(question, chatHistory);
      setAnswer(response.answer);
      
      // Add to chat history
      setChatHistory(prev => [...prev, { question, answer: response.answer }]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
      setAnswer("I apologize, but I'm unable to provide legal advice at this moment. Please try again or contact our office directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0a06] font-serif text-[#e8d9b0] relative overflow-hidden">
      {/* Scanline texture */}
      <div className="fixed inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.008)_2px,rgba(255,255,255,0.008)_4px)] pointer-events-none z-0" />

      {/* Gold top border */}
      <div className="h-1 bg-gradient-to-r from-[#2a1f00] via-[#c9a84c] to-[#f0d080] relative z-10" />

      {/* ── HEADER ── */}
      <header className="border-b border-[#3a2e14] py-8 px-8 flex items-center justify-between relative z-5 bg-[#0a0702] bg-opacity-60 backdrop-blur-md">
        <div className="flex items-center gap-5">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="22" r="21" stroke="#c9a84c" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="22" y1="10" x2="22" y2="34" stroke="#c9a84c" strokeWidth="1.5" />
            <line x1="12" y1="16" x2="32" y2="16" stroke="#c9a84c" strokeWidth="1.5" />
            <path d="M12 16 L8 24 Q12 27 16 24 Z" fill="none" stroke="#c9a84c" strokeWidth="1.2" />
            <path d="M32 16 L28 24 Q32 27 36 24 Z" fill="none" stroke="#c9a84c" strokeWidth="1.2" />
            <line x1="17" y1="34" x2="27" y2="34" stroke="#c9a84c" strokeWidth="1.5" />
          </svg>
          <div>
            <div className="text-xs tracking-widest text-[#c9a84c] uppercase mb-1">Law Offices of</div>
            <div className="text-xl font-bold text-[#f0d080] tracking-wide leading-none">Goodman &amp; Associates</div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-[#7a6a40] tracking-widest uppercase">Est. 2002 · Albuquerque, NM</div>
          <div className="text-sm text-[#c9a84c] italic mt-1">"It's all good, man."</div>
        </div>
      </header>

      {/* ── HERO ── */}
      <div className="text-center py-16 relative z-5 border-b border-[#2a2010]">
        <div className="text-xs tracking-widest text-[#7a6a40] uppercase mb-4">
          ⸻ &nbsp;Plain-English Legal Guidance&nbsp; ⸻
        </div>
        <h1 className="text-4xl font-bold text-[#f0d080] mb-4 text-shadow-md">Legal Assistant</h1>
        <p className="text-base text-[#9a8a5a] mx-auto leading-relaxed italic">
          Whether you're a lawyer sharpening an argument or a civilian who just got a confusing
          contract — ask in plain English and get a straight answer.
          <br />
          <span className="text-sm text-[#6a5a30]">Discretion guaranteed. Results not.</span>
        </p>

        {/* Topic badges */}
        <div className="flex justify-center gap-3 mt-7 flex-wrap">
          {TOPICS.map((tag) => (
            <span key={tag} className="text-xs tracking-widest text-[#7a6a40] uppercase border border-[#2a2010] px-4 py-1 rounded-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ── MAIN ── */}
      <main className="max-w-4xl mx-auto py-16 px-8 relative z-5 flex flex-col gap-10">
        {/* Tips bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 bg-[#2a2010] border border-[#2a2010]">
          {TIPS.map(({ icon, label, tip }) => (
            <div key={label} className="bg-[#140f05] p-4 flex gap-3 items-start">
              <span className="text-[#c9a84c] text-xl">{icon}</span>
              <div>
                <div className="text-sm text-[#c9a84c] font-semibold">{label}</div>
                <div className="text-xs text-[#6a5a30] mt-1 italic">{tip}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── QUESTION SECTION ── */}
        <section>
          <SectionLabel number="I" text="State Your Legal Question" />
          <div className="border border-[#3a2e14] rounded-md bg-[#140f05] p-8 relative">
            <CornerAccent pos="tl" />
            <CornerAccent pos="br" />

            <p className="text-xs text-[#7a6a40] tracking-widest uppercase mb-3">No legal jargon required — plain English works just fine</p>

            <textarea
              rows={6}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. 'My landlord hasn't returned my deposit in 45 days. What can I do?'"
              className="w-full bg-[#0a0702] border border-[#3a2e14] rounded-md text-[#e8d9b0] text-sm p-4 resize-none outline-none transition-all focus:border-[#c9a84c]"
            />

            <button
              onClick={handleAsk}
              disabled={loading || !question.trim()}
              className="w-full mt-6 py-3 bg-[#c9a84c] text-[#f0d080] text-sm uppercase tracking-wider font-semibold rounded-md cursor-pointer disabled:bg-transparent disabled:text-[#5a4a2a] disabled:border-[#3a2e14]"
            >
              {loading ? (
                <><LoadingDots /><span>Reviewing your matter…</span></>
              ) : (
                "Request Counsel"
              )}
            </button>
          </div>
        </section>

        {/* ── ANSWER SECTION ── */}
        {(answer || loading) && (
          <section>
            <SectionLabel number="II" text="Counsel's Response" />
            <div className="border border-[#4a3a1a] rounded-md bg-[#190f05] p-8 relative">
              <CornerAccent pos="tl" />
              <CornerAccent pos="br" />

              {/* Letterhead */}
              <div className="border-b border-[#3a2e14] mb-6 pb-4 flex justify-between items-end">
                <div>
                  <div className="text-xs text-[#5a4a2a] tracking-widest uppercase">Legal Opinion</div>
                  <div className="text-sm text-[#c9a84c] italic">Goodman &amp; Associates</div>
                </div>
                <div className="text-xs text-[#5a4a2a]">
                  {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </div>
              </div>

              {loading ? (
                <div className="text-[#7a6a40] italic text-center py-4">Counsel is reviewing your matter…</div>
              ) : error ? (
                <div className="text-[#a84444] leading-relaxed text-base">
                  <div className="mb-2 text-sm text-[#c9a84c]">⚠️ Service Unavailable</div>
                  <p>{answer}</p>
                  {error && <p className="text-xs text-[#8a5a5a] mt-2 italic">Error: {error}</p>}
                </div>
              ) : (
                <p className="text-[#d8c990] leading-relaxed text-base">{answer}</p>
              )}

              {answer && (
                <div className="mt-6 pt-4 border-t border-[#2a2010] flex justify-between items-center flex-wrap gap-2">
                  <div className="text-xs text-[#4a3a1a] tracking-wider uppercase">AI-generated · Not a substitute for licensed legal counsel</div>
                  <div className="text-sm text-[#7a6a40] italic">— S. Goodman, Esq.</div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#2a2010] py-6 text-center relative z-5">
        <div className="text-xs text-[#4a3a1a] tracking-wider uppercase">Goodman &amp; Associates · 1216 Broadway NE, Albuquerque, NM 87102 · (505) 555-0170</div>
        <div className="text-xs text-[#3a2e0a] mt-2 italic">Attorney-client privilege applies. Results may vary. Satisfaction not guaranteed by state bar. Better call us first.</div>
      </footer>

      {/* Gold bottom border */}
      <div className="h-1 bg-gradient-to-r from-[#2a1f00] via-[#c9a84c] to-[#f0d080]" />
    </div>
  );
}