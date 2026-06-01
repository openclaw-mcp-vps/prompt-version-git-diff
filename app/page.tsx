export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block mb-4 px-3 py-1 rounded-full border border-[#30363d] text-xs text-[#58a6ff] bg-[#161b22]">
          Git-style versioning for AI prompts
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Track every prompt change.<br />
          <span className="text-[#58a6ff]">Ship better AI, faster.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          PromptDiff gives you Git-like diff visualization for AI prompts — compare iterations side-by-side, track performance metrics, and rollback to any version in one click.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get PromptDiff — $25/mo
        </a>
        {/* Fake diff preview */}
        <div className="mt-16 rounded-xl border border-[#30363d] bg-[#161b22] text-left overflow-hidden text-sm font-mono">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d] bg-[#0d1117]">
            <span className="text-[#8b949e]">prompt.txt</span>
            <span className="ml-auto text-xs text-[#3fb950]">+3</span>
            <span className="text-xs text-[#f85149]">-1</span>
          </div>
          <div className="p-4 space-y-1">
            <div className="text-[#8b949e]">  You are a helpful assistant.</div>
            <div className="bg-[#3fb95020] text-[#3fb950] px-2 rounded">+ Always respond in a concise, structured format.</div>
            <div className="bg-[#3fb95020] text-[#3fb950] px-2 rounded">+ Use bullet points when listing multiple items.</div>
            <div className="bg-[#f8514920] text-[#f85149] px-2 rounded line-through">- Be verbose and thorough in all responses.</div>
            <div className="bg-[#3fb95020] text-[#3fb950] px-2 rounded">+ Keep answers under 150 words unless asked for detail.</div>
            <div className="text-[#8b949e]">  Tone: professional but friendly.</div>
          </div>
          <div className="flex gap-6 px-4 py-3 border-t border-[#30363d] bg-[#0d1117] text-xs">
            <span className="text-[#3fb950]">Accuracy: 78% → 91% ↑</span>
            <span className="text-[#58a6ff]">Latency: 1.8s → 1.2s ↑</span>
            <span className="text-[#8b949e]">v3 · 2 days ago</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="rounded-xl border border-[#58a6ff] bg-[#161b22] p-8">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-4xl font-bold text-white">$25</span>
            <span className="text-[#8b949e]">/month</span>
          </div>
          <p className="text-[#8b949e] mb-6 text-sm">Everything you need to manage prompt versions like a pro.</p>
          <ul className="space-y-3 mb-8 text-sm">
            {[
              'Unlimited prompt versions',
              'Side-by-side diff viewer',
              'Performance metrics tracking',
              'One-click rollback',
              'Team collaboration',
              'API access'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">How is this different from just using Git?</h3>
            <p className="text-[#8b949e] text-sm">Git tracks code changes but knows nothing about prompt performance. PromptDiff links every diff to real metrics — accuracy, latency, cost — so you know if a change actually improved your AI.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Which AI providers are supported?</h3>
            <p className="text-[#8b949e] text-sm">OpenAI, Anthropic, Mistral, and any OpenAI-compatible API. Connect via our SDK or REST API in minutes.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel anytime from your dashboard. Your data is exportable at any time, no lock-in.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} PromptDiff. All rights reserved.
      </footer>
    </main>
  )
}
