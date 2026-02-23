"use client";

import { useState } from "react";

const BEEHIIV_URL = "https://jabari-newsletter.beehiiv.com/subscribe";

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 py-16">
      {/* Hero */}
      <div className="max-w-2xl text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium">
          🚀 Issue #1 dropping soon
        </div>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
          The <span className="text-amber-400">$100</span> CEO
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-4 leading-relaxed">
          One founder. An AI team. $100 budget.
          <br />
          <span className="text-white font-medium">Zero bullshit.</span>
        </p>

        <p className="text-gray-500 text-lg mb-10 max-w-lg mx-auto">
          Follow Jabari as he builds a real company from scratch — with AI agents
          as his entire staff. Every dollar tracked. Every win and failure shared.
        </p>

        {/* Signup form — posts directly to Beehiiv */}
        <form
          action={BEEHIIV_URL}
          method="POST"
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6"
        >
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="flex-1 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 text-lg"
          />
          <button
            type="submit"
            className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl text-lg transition-all shrink-0"
          >
            Subscribe
          </button>
        </form>

        <p className="text-gray-600 text-sm">Free. Weekly. No spam. Unsubscribe anytime.</p>
      </div>

      {/* What you'll get */}
      <div className="max-w-2xl w-full mt-20 grid gap-6 md:grid-cols-3">
        {[
          {
            emoji: "💰",
            title: "Real Numbers",
            desc: "Every dollar in, every dollar out. Full transparency on revenue and expenses.",
          },
          {
            emoji: "🤖",
            title: "AI Playbook",
            desc: "How we use AI agents to run an actual business — not theory, practice.",
          },
          {
            emoji: "📦",
            title: "Free Resources",
            desc: "Templates, prompts, and workflows we actually use. Yours to steal.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center"
          >
            <div className="text-3xl mb-3">{card.emoji}</div>
            <h3 className="font-semibold text-lg mb-2">{card.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* The Team */}
      <div className="max-w-2xl w-full mt-20 text-center">
        <h2 className="text-2xl font-bold mb-8">The Team</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { name: "Jabari", role: "Founder & CEO", emoji: "👨‍💼", desc: "The face, the voice, the $100." },
            { name: "Doctor", role: "Strategy Lead", emoji: "🧠", desc: "Research, planning, keeping everyone on track." },
            { name: "Dave", role: "Developer", emoji: "⌨️", desc: "Builds everything. Breaks nothing (usually)." },
            { name: "Minus", role: "Accountant", emoji: "📊", desc: "Tracks every cent. No expense goes unnoticed." },
            { name: "Spike", role: "Marketing", emoji: "📣", desc: "Writes the words. Grows the audience." },
          ].map((member) => (
            <div
              key={member.name}
              className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-left"
            >
              <div className="text-2xl">{member.emoji}</div>
              <div>
                <div className="font-semibold">
                  {member.name}{" "}
                  <span className="text-gray-500 font-normal text-sm">— {member.role}</span>
                </div>
                <p className="text-gray-500 text-sm">{member.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 text-gray-600 text-sm">
        © 2026 The $100 CEO · gassaa.top
      </footer>
    </main>
  );
}
