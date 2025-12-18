
import React from 'react';

export const WhitepaperContent: React.FC = () => {
  return (
    <div className="space-y-32 text-zinc-300 leading-relaxed text-lg">
      
      {/* 00. COVER PAGE */}
      <section id="cover" className="min-h-screen flex flex-col items-center justify-center text-center relative">
        <div className="absolute top-0 w-full flex justify-between font-mono text-[10px] text-zinc-600 tracking-[0.4em]">
          <span>UNCLASSIFIED // FOUO</span>
          <span>INTERNAL USE ONLY</span>
        </div>
        
        <div className="w-96 h-96 rounded-full border border-zinc-800 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-zinc-950 to-black">
          <div className="absolute inset-0 opacity-10"></div>
          
          <div className="z-10 px-8">
            <p className="font-mono text-[10px] tracking-[0.5em] text-zinc-400 mb-6">TOP SECRET // EYES ONLY</p>
            <h1 className="font-display text-5xl font-black text-white leading-[0.9] tracking-tighter mb-4 uppercase">
              UFO ARMY<br />
              <span className="text-cyan-400 text-3xl leading-[0.5]">DISCLOSURE, TOKENIZED</span>
            </h1>
            <div className="h-px w-12 bg-zinc-700 mx-auto my-6"></div>
            <p className="text-zinc-400 text-sm italic font-light">
              Solving the Asymmetry of the Disclosure Era via Decentralized Lobbying.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
          <div>
            <p className="text-zinc-700">Version</p>
            <p className="text-zinc-300">2.0</p>
          </div>
          <div>
            <p className="text-zinc-700">Date</p>
            <p className="text-zinc-300">2025</p>
          </div>
          <div>
            <p className="text-zinc-700">Author</p>
            <p className="text-zinc-300">High Command</p>
          </div>
        </div>
      </section>

      {/* 01. EXECUTIVE SUMMARY */}
      <section id="summary" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">01. Executive Summary</span>
        </div>
        
        <div className="space-y-6">
          <p className="font-bold text-white text-xl italic">
            For eighty years, the question lived in the dark — Are we alone? Then came the testimony. Cover blown. Doors open. A crack in the silence.
          </p>
          
          <div className="space-y-1">
            <span className="staccato-line">But even with that crack, the same pattern holds.</span>
            <span className="staccato-line">Institutions act with structure.</span>
            <span className="staccato-line">Data. Budgets. Continuity.</span>
            <span className="staccato-line">The public has none.</span>
            <span className="staccato-line">No visibility. No coordination.</span>
            <span className="staccato-line">No capacity for sustained pressure.</span>
          </div>

          <p className="text-white font-semibold italic">
            UFO ARMY exists to correct that with a global lobby built for disclosure. It works in layers.
          </p>

          <ul className="wp-list space-y-4">
            <li>
              <strong>A Signal Layer</strong> shows up everywhere the phenomenon surfaces. Campaigns. Content. Events. Public actions working to create visibility rather than scattering into noise.
            </li>
            <li>
              <strong>A Command Layer</strong> organizes the work. Missions. Data. Ranks. A central relay coordinating contributions into continuity.
            </li>
            <li>
              <strong>A Support Layer</strong> funds the frontier. Research. Legal challenges. FOIA strikes. Ongoing investigations and journalism, building sustained pressure.
            </li>
          </ul>

          <div className="space-y-1">
            <span className="staccato-line">Tying it together is the <strong>UFO ARMY Token</strong>.</span>
            <span className="staccato-line">Access and verification across layers.</span>
            <span className="staccato-line">Rewards for contribution.</span>
            <span className="staccato-line">Governance.</span>
          </div>

          <div className="space-y-1">
            <span className="staccato-line">Together, these elements deliver what disclosure never had.</span>
            <span className="staccato-line">The structure to build pressure.</span>
            <span className="staccato-line">To shape it.</span>
            <span className="staccato-line">To aim it.</span>
          </div>

          <p className="text-white">And pressure, once aimed, does only one thing—</p>
          
          <p className="text-cyan-400 font-bold text-2xl mt-4">
            This is the disclosure era. UFO Army is how you enter it.
          </p>
        </div>
      </section>

      {/* 02. THE DISCLOSURE PROBLEM */}
      <section id="problem" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">02. The Disclosure Problem</span>
        </div>
        
        <div className="space-y-8">
          <div className="space-y-1">
            <span className="staccato-line">Disclosure once lived behind a social firewall.</span>
            <span className="staccato-line italic">“Crazy talk!”</span>
            <span className="staccato-line italic">“Must be drugs!”</span>
            <span className="staccato-line">Most people hesitated to speak.</span>
          </div>
          <div className="space-y-1">
            <span className="staccato-line">That firewall is dissipating.</span>
            <span className="staccato-line">Fast.</span>
            <span className="staccato-line">Now, the bigger problem hides in its wake:</span>
            <span className="staccato-line">Structural asymmetry.</span>
          </div>

          <div className="pt-8 space-y-4">
            <h3 className="text-white font-display text-xl uppercase tracking-tighter">Structural Asymmetry</h3>
            <div className="space-y-1">
              <span className="staccato-line">Disclosure has two camps.</span>
              <span className="staccato-line">Institutions in one.</span>
              <span className="staccato-line">Individuals in the other.</span>
              <span className="staccato-line">Between them lies a gap.</span>
              <span className="staccato-line">Asymmetry.</span>
            </div>
          </div>

          <div className="bg-zinc-950 p-6 border-l-2 border-zinc-800 space-y-6">
            <h4 className="text-zinc-400 font-mono text-lg uppercase tracking-widest">Camp #1 — Institutions</h4>
            <div className="space-y-1">
              <span className="staccato-line">Institutions don’t dominate disclosure because they “hide the truth.”</span>
              <span className="staccato-line">That era is over.</span>
              <span className="staccato-line">Hearings. Public reports. On-record testimony.</span>
              <span className="staccato-line">The veil is lifting.</span>
            </div>
            
            <p className="italic">But here’s the part that matters: Even as the posture changes, the structure does not. The same machinery that made secrecy possible is the same machinery that shapes disclosure today. It is:</p>
            
            <ul className="wp-list">
              <li><strong>Continuous:</strong> Offices, committees, archives, and processes that persist long after individuals cycle out.</li>
              <li><strong>Controlled:</strong> Classification protocols, FOIA filters, legal reviews, public-affairs bottlenecks.</li>
              <li><strong>Enduring:</strong> Decades of accumulated institutional knowledge, archives; indexed fragments most will never see.</li>
              <li><strong>Funded:</strong> Automatic government funding. No campaigns, no rallies, no community organizing required.</li>
            </ul>

            <div className="space-y-1">
              <span className="staccato-line">So yes, the tone has shifted.</span>
              <span className="staccato-line">And yes, more is acknowledged.</span>
              <span className="staccato-line">But what’s released,</span>
              <span className="staccato-line">When it’s released,</span>
              <span className="staccato-line">How it’s released;</span>
              <span className="staccato-line">It’s all still restrained by the same machinery.</span>
            </div>
          </div>

          <div className="bg-zinc-950 p-6 border-l-2 border-zinc-800 space-y-6">
            <h4 className="text-zinc-400 font-mono text-lg uppercase tracking-widest">Camp #2 — Citizens</h4>
            <div className="space-y-1">
              <span className="staccato-line">Citizens can assert pressure.</span>
              <span className="staccato-line">Generate headlines.</span>
              <span className="staccato-line">Trend topics, swamp switchboards, vote, organize hearings…</span>
              <span className="staccato-line">They can do anything.</span>
              <span className="staccato-line">And nothing.</span>
            </div>
            
            <div className="space-y-1">
              <span className="staccato-line">Attention comes in fits and starts.</span>
              <span className="staccato-line">Communities form and dissolve.</span>
              <span className="staccato-line">Outrage cycles eb and flow.</span>
              <span className="staccato-line">Because no infrastructure carries yesterday’s momentum into tomorrow, the result is predictable.</span>
              <span className="staccato-line">A gap emerges.</span>
            </div>
          </div>

          <div className="pt-8 space-y-6">
            <h3 className="text-white font-display text-xl uppercase tracking-tighter">The Gap — Asymmetry</h3>
            <div className="space-y-1">
              <span className="staccato-line">Asymmetry defines the gap.</span>
              <span className="staccato-line">Institutions can sustain their position indefinitely.</span>
              <span className="staccato-line">The public cannot for more than a moment.</span>
            </div>

            <div className="space-y-1">
              <span className="staccato-line">This is the problem that survived the collapse of the taboo.</span>
              <span className="staccato-line">Because the asymmetry isn’t emotional.</span>
              <span className="staccato-line">It’s mechanical, by design.</span>
            </div>
            
            <div className="space-y-1">
              <span className="staccato-line">Even as the conversation opens, the power dynamics remain.</span>
              <span className="staccato-line">And they always will.</span>
              <span className="staccato-line">Unless—</span>
              <span className="staccato-line">A counter-structure exists.</span>
              <span className="staccato-line">One that doesn’t vanish when the news cycle turns over.</span>
              <span className="staccato-line">One that doesn’t depend on outrage to stay alive.</span>
              <span className="staccato-line">One that can hold pressure long enough for it to matter.</span>
            </div>
          </div>

          <div className="bg-cyan-400/10 border border-cyan-400/30 p-8 rounded-lg mt-12 space-y-6">
            <h3 className="text-cyan-400 font-display text-2xl uppercase tracking-tighter">Closing the Gap — UFO ARMY</h3>
            <div className="space-y-1 text-white">
              <span className="staccato-line font-bold">UFO ARMY.</span>
              <span className="staccato-line">Created to build the counter-structure.</span>
              <span className="staccato-line">To carry momentum from one news cycle to the next.</span>
              <span className="staccato-line">To turn scattered effort into coordinated leverage.</span>
              <span className="staccato-line">To give citizens continuity where none exists.</span>
              <span className="staccato-line">To match institutional endurance.</span>
              <span className="staccato-line">To close the gap at the heart of <strong>The Disclosure Problem</strong>.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 03. WHY NOW */}
      <section id="why-now" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">03. Why Now</span>
        </div>
        
        <div className="space-y-8">
          <div className="space-y-1">
            <span className="staccato-line">Most people can feel it.</span>
            <span className="staccato-line">The conversation is shifting.</span>
            <span className="staccato-line">What was once a punchline now sits in mainstream debate.</span>
            <span className="staccato-line">What was once private curiosity is now public consensus.</span>
            <span className="staccato-line">Polling confirms it.</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            <div className="bg-zinc-900 p-6 border border-zinc-800 rounded">
              <p className="text-cyan-400 font-mono text-[14px] uppercase mb-2">Pew Research — June 2021</p>
              <p className="text-white font-bold leading-snug">2-in-3 Americans believe in intelligent life beyond Earth.</p>
            </div>
            <div className="bg-zinc-900 p-6 border border-zinc-800 rounded">
              <p className="text-cyan-400 font-mono text-[14px] uppercase mb-2">IPSOS — July 2023</p>
              <p className="text-white font-bold leading-snug">1-in-10 Americans report seeing a UFO.</p>
            </div>
            <div className="bg-zinc-900 p-6 border border-zinc-800 rounded">
              <p className="text-cyan-400 font-mono text-[14px] uppercase mb-2">Decision Desk HQ — April 2025</p>
              <p className="text-white font-bold leading-snug">3-in-4 Americans say the US Government might be hiding something.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="staccato-line">The taboo is over.</span>
              <span className="staccato-line">These aren’t fringe beliefs anymore.</span>
              <span className="staccato-line">And institutions feel that shift.</span>
            </div>
            
            <div className="space-y-1">
              <span className="staccato-line">Hearings surface faster.</span>
              <span className="staccato-line">Reports land with fewer jokes attached.</span>
              <span className="staccato-line">Officials choose their words with caution—</span>
              <span className="staccato-line text-zinc-400 italic">“Objects exhibiting unusual flight characteristics”;</span>
              <span className="staccato-line text-zinc-400 italic">“Cross-domain capabilities”;</span>
              <span className="staccato-line text-zinc-400 italic">“National security concern”—</span>
              <span className="staccato-line">That comes only when the audience has changed beneath them.</span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="staccato-line">That’s why <strong>now</strong> is so different.</span>
            <span className="staccato-line">The asymmetry persists.</span>
            <span className="staccato-line">But a window has opened.</span>
            <span className="staccato-line">A window where the conditions finally allow for a structure to flourish.</span>
          </div>

          <div className="space-y-1">
            <span className="staccato-line">Without it, this moment becomes another historical blip.</span>
            <span className="staccato-line">With it, the trajectory changes.</span>
          </div>
        </div>
      </section>

      {/* 04. WHAT IS UFO ARMY? */}
      <section id="what-is" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">04. What Is UFO ARMY?</span>
        </div>
        
        <div className="space-y-8">
          <p>There’s no great mystery here. A structural problem requires a structural solution.</p>
          
          <div className="space-y-1">
            <span className="staccato-line font-bold text-white uppercase">UFO ARMY is that.</span>
            <span className="staccato-line">A structural solution.</span>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="staccato-line">Its purpose is simple.</span>
              <span className="staccato-line">Take individual actions—</span>
              <span className="staccato-line italic">posts, letters, investigations, translations, FOIAs—</span>
              <span className="staccato-line">and turn them into continuous signal.</span>
              <span className="staccato-line">Actions that, when organized, form missions—</span>
              <span className="staccato-line font-bold text-white">the basic unit of a continuous civilian lobby.</span>
            </div>
          </div>

          <p>But a system like this needs something else — a way to move value, assign work, and verify contribution across layers.</p>

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="staccato-line font-bold text-white uppercase">UFO ARMY Token provides that.</span>
              <span className="staccato-line">It grants access to the tools and channels needed to coordinate.</span>
              <span className="staccato-line">It makes contributions verifiable.</span>
              <span className="staccato-line">It makes missions rewardable.</span>
              <span className="staccato-line">And it directs resources to the places that need it the most.</span>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 rounded border border-zinc-800 space-y-4">
            <p className="font-mono text-[24px] text-cyan-400 uppercase tracking-widest">In short:</p>
            <div className="space-y-6">
              <p>UFO ARMY is a system. A system that organizes public interest into <strong>missions</strong>, and missions into a functioning <strong>lobby</strong>.</p>
              <div className="space-y-1">
                <p>The <strong>UFO ARMY Token</strong> provides support—</p>
                <span className="staccato-line ml-4">to the system;</span>
                <span className="staccato-line ml-4">to its participants—</span>
                <span className="staccato-line">and drives disclosure forward.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. ECOSYSTEM OVERVIEW */}
      <section id="ecosystem" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">05. Ecosystem Overview</span>
        </div>
        
        <div className="space-y-12">
          <div className="space-y-1">
            <p className="text-white font-semibold pb-4">UFO ARMY works across three layers:</p>
            <p className="text-zinc-400 text-xl italic">Signal — Command — Support</p>
          </div>

          {/* Signal Layer */}
          <div className="space-y-6">
            <h3 className="text-cyan-400 font-display text-2xl uppercase tracking-tighter">The Signal Layer – Content & Campaigns</h3>
            <p>The Signal Layer is the public face of UFO ARMY. It’s where visibility is created, amplified, and sustained. It includes:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-zinc-950 p-6 border border-zinc-900 rounded">
                <h4 className="text-white font-bold mb-3">Coordinated Campaigns</h4>
                <ul className="text-sm space-y-2 text-zinc-400">
                  <li className="flex gap-2"><span>○</span> Social-media “missions” aligned with hearings, testimonies, anniversaries, and document drops.</li>
                  <li className="flex gap-2"><span>○</span> Synchronized posting waves built on shared assets and messaging.</li>
                </ul>
              </div>
              <div className="bg-zinc-950 p-6 border border-zinc-900 rounded">
                <h4 className="text-white font-bold mb-3">Educational Content</h4>
                <ul className="text-sm space-y-2 text-zinc-400">
                  <li className="flex gap-2"><span>○</span> Explainers, timelines, summaries of complex cases.</li>
                  <li className="flex gap-2"><span>○</span> Translation pipelines to expand global reach.</li>
                  <li className="flex gap-2"><span>○</span> Short-form and long-form material: threads, videos, infographics, live sessions.</li>
                </ul>
              </div>
              <div className="bg-zinc-950 p-6 border border-zinc-900 rounded">
                <h4 className="text-white font-bold mb-3">Events & Activations</h4>
                <ul className="text-sm space-y-2 text-zinc-400">
                  <li className="flex gap-2"><span>○</span> Local meetups, screenings, panel discussions.</li>
                  <li className="flex gap-2"><span>○</span> Online AMAs with researchers, journalists, and experts.</li>
                </ul>
              </div>
              <div className="bg-zinc-950 p-6 border border-zinc-900 rounded">
                <h4 className="text-white font-bold mb-3">Media & Policy Engagement</h4>
                <ul className="text-sm space-y-2 text-zinc-400">
                  <li className="flex gap-2"><span>○</span> Letter-writing toolkits for lawmakers and agencies.</li>
                  <li className="flex gap-2"><span>○</span> Coordinated support for investigative journalism and serious documentaries.</li>
                </ul>
              </div>
            </div>

            <div className="p-4 bg-zinc-900/50 border-l-4 border-cyan-400 text-sm">
              <p className="text-cyan-400 font-mono text-[24px] uppercase mb-5">Token Interactions</p>
              <ul className="space-y-2 text-zinc-300">
                <li>● Token-gated coordination channels and media kits.</li>
                <li>● Token rewards for high-impact content, events, or mobilizations.</li>
                <li>● Signal outputs feed back into DAF governance: campaigns that prove effective justify further support.</li>
              </ul>
            </div>
          </div>

          {/* Command Layer */}
          <div className="space-y-6 pt-12 border-t border-zinc-900">
            <h3 className="text-cyan-400 font-display text-2xl uppercase tracking-tighter">The Command Layer – Tools & Data</h3>
            <p>The Command Layer is where UFO ARMY plans, tracks, and learns. It’s the operational core. It consists of:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-zinc-950 p-6 border border-zinc-900 rounded">
                <h4 className="text-white font-bold mb-3">Mission Dashboard</h4>
                <ul className="text-sm space-y-2 text-zinc-400">
                  <li className="flex gap-2"><span>○</span> A central interface listing missions, required actions, deadlines, and available bounties.</li>
                  <li className="flex gap-2"><span>○</span> Progress indicators: FOIA filings, letters sent, events organized, content deployed.</li>
                </ul>
              </div>
              <div className="bg-zinc-950 p-6 border border-zinc-900 rounded">
                <h4 className="text-white font-bold mb-3">Evidence & Knowledge Base</h4>
                <ul className="text-sm space-y-2 text-zinc-400">
                  <li className="flex gap-2"><span>○</span> Curated declassified documents, testimonies, radar data, and research.</li>
                  <li className="flex gap-2"><span>○</span> Community tagging, referencing, and summarization for clarity and accessibility.</li>
                </ul>
              </div>
              <div className="bg-zinc-950 p-6 border border-zinc-900 rounded">
                <h4 className="text-white font-bold mb-3">Reputation & Ranks</h4>
                <ul className="text-sm space-y-2 text-zinc-400">
                  <li className="flex gap-2"><span>○</span> Non-transferable, on-chain badges for roles (Citizen, Scout, Captain…) and achievements (FOIA Operator, Chapter Founder…).</li>
                  <li className="flex gap-2"><span>○</span> Reputation influences eligibility for sensitive missions and governance weight.</li>
                </ul>
              </div>
              <div className="bg-zinc-950 p-6 border border-zinc-900 rounded">
                <h4 className="text-white font-bold mb-3">Analytics & Reporting</h4>
                <ul className="text-sm space-y-2 text-zinc-400">
                  <li className="flex gap-2"><span>○</span> Transparent dashboards showing campaign performance and treasury allocation.</li>
                  <li className="flex gap-2"><span>○</span> Public summaries suitable for media, research, and advocacy.</li>
                </ul>
              </div>
            </div>

            <div className="p-4 bg-zinc-900/50 border-l-4 border-cyan-400 text-sm">
              <p className="text-cyan-400 font-mono text-[24px] uppercase mb-5">Token Interactions</p>
              <ul className="space-y-2 text-zinc-300">
                <li>● Staking to claim mission tasks and avoid duplication/spam.</li>
                <li>● Rewards and badges tied to verified actions.</li>
                <li>● Governance proposals and voting surfaced through the same interface—connecting strategy to operations.</li>
              </ul>
            </div>
          </div>

          {/* Support Layer */}
          <div className="space-y-6 pt-12 border-t border-zinc-900">
            <h3 className="text-cyan-400 font-display text-2xl uppercase tracking-tighter">The Support Layer – Disclosure Action Fund (DAF)</h3>
            <p>The Support Layer is where UFO ARMY pools and deploys resources. It’s the engine that keeps disclosure in motion.</p>
            <p>At its center is the <strong>Disclosure Action Fund (DAF)</strong>:</p>
            
            <ul className="wp-list">
              <li>Seeded by token allocations, ecosystem fees (if any), donations, and partner contributions.</li>
              <li>Governed by the UFO ARMY framework under defined guardrails.</li>
              <li>Dedicated exclusively to projects that advance disclosure.</li>
            </ul>

            <div className="bg-zinc-900 p-8 rounded border border-zinc-800 space-y-6">
              <h4 className="text-white font-mono text-sm uppercase tracking-widest border-b border-zinc-800 pb-2">The DAF May Fund:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h5 className="text-white font-bold mb-2">Legal & FOIA Work</h5>
                  <ul className="text-sm text-zinc-400 space-y-1">
                    <li className="flex gap-2"><span>○</span> Strategic FOIA campaigns, appeals, precedent-setting cases.</li>
                    <li className="flex gap-2"><span>○</span> Legal support for responsible whistleblowing.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-white font-bold mb-2">Research & Data Infrastructure</h5>
                  <ul className="text-sm text-zinc-400 space-y-1">
                    <li className="flex gap-2"><span>○</span> Independent scientific work, data-collection efforts, instrument deployments.</li>
                    <li className="flex gap-2"><span>○</span> Tools for aggregating, annotating, and analyzing UAP-related material.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-white font-bold mb-2">Media & Storytelling</h5>
                  <ul className="text-sm text-zinc-400 space-y-1">
                    <li className="flex gap-2"><span>○</span> Documentaries, investigative series, long-form journalism.</li>
                    <li className="flex gap-2"><span>○</span> Grants for credible outlets pursuing disclosure-relevant reporting.</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-white font-bold mb-2">Community & Chapters</h5>
                  <ul className="text-sm text-zinc-400 space-y-1">
                    <li className="flex gap-2"><span>○</span> Seed grants for local chapters (“cells/squadrons”).</li>
                    <li className="flex gap-2"><span>○</span> Support for translation networks, events, coordination training.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p>These are examples. But eligibility is simpler:</p>
              <div className="italic text-zinc-400 pl-6 border-l-2 border-zinc-800 space-y-1">
                <p>“Does it strengthen disclosure?”</p>
                <p>“Does it return value to the UFO ARMY?”</p>
              </div>
              <p>That is the threshold—Results, data, or impact. That is what a project must give back.</p>
            </div>

            <div className="p-4 bg-zinc-900/50 border-l-4 border-cyan-400 text-sm">
              <p className="text-cyan-400 font-mono text-[24px] uppercase mb-5">Token Interactions</p>
              <ul className="space-y-2 text-zinc-300">
                <li>● A defined token share and/or revenue channel funds the DAF.</li>
                <li>● Token and reputation holders propose and prioritize spending, within limits.</li>
                <li>● All allocations are publicly reported: amounts, recipients, and intended outcomes.</li>
              </ul>
            </div>
            <p className="text-s text-zinc-400 italic">Note: DAF resources are assets for impact, not payouts or profit streams for token holders.</p>
          </div>
        </div>
      </section>

      {/* 06. GUIDING VALUES */}
      <section id="values" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">06. Guiding Values</span>
        </div>
        
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="staccato-line text-white font-semibold">Our mission is clear: build sustained public pressure.</span>
            </div>
            
            <div className="space-y-1">
              <span className="staccato-line">But pressure without discipline fails.</span>
              <span className="staccato-line">It fractures.</span>
              <span className="staccato-line">It loses credibility.</span>
              <span className="staccato-line">It hands institutions an excuse to ignore it.</span>
            </div>
            
            <div className="space-y-1">
              <span className="staccato-line">These are the ideals.</span>
              <span className="staccato-line">But they’re also the constraints.</span>
              <span className="staccato-line">The guardrails that keep the mission credible.</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-zinc-950 p-6 border border-zinc-900 text-center space-y-4 flex flex-col items-center justify-center">
              <h4 className="text-cyan-400 font-display uppercase tracking-widest text-sm">Truth</h4>
              <div className="space-y-1 text-sm text-zinc-400">
                <p className="font-bold text-white italic">Facts only.</p>
                <p>Every claim must have evidence.</p>
              </div>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 text-center space-y-4 flex flex-col items-center justify-center">
              <h4 className="text-cyan-400 font-display uppercase tracking-widest text-sm">Non-Violence</h4>
              <div className="space-y-1 text-sm text-zinc-400">
                <p className="font-bold text-white italic">Force discredits itself.</p>
                <p>Legitimacy is the only leverage that grows.</p>
              </div>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 text-center space-y-4 flex flex-col items-center justify-center">
              <h4 className="text-cyan-400 font-display uppercase tracking-widest text-sm">Transparency</h4>
              <div className="space-y-1 text-sm text-zinc-400">
                <p className="font-bold text-white italic">Confront opacity. Don’t recreate it.</p>
                <p>Decisions must stay visible.</p>
              </div>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 text-center space-y-4 flex flex-col items-center justify-center">
              <h4 className="text-cyan-400 font-display uppercase tracking-widest text-sm">Scientific Seriousness</h4>
              <div className="space-y-1 text-sm text-zinc-400">
                <p className="font-bold text-white italic">No speculation dressed as proof.</p>
                <p>Standards make the work durable.</p>
              </div>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 text-center space-y-4 flex flex-col items-center justify-center">
              <h4 className="text-cyan-400 font-display uppercase tracking-widest text-sm">Global Inclusivity</h4>
              <div className="space-y-1 text-sm text-zinc-400">
                <p className="font-bold text-white italic">No gatekeeping or borders on participation.</p>
                <p>Pressure scales when anyone, anywhere, can join.</p>
              </div>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 text-center space-y-4 flex flex-col items-center justify-center">
              <h4 className="text-cyan-400 font-display uppercase tracking-widest text-sm">Conduct & Discipline</h4>
              <div className="space-y-1 text-sm text-zinc-400">
                <p className="font-bold text-white italic">Credibility requires restraint.</p>
                <p>Harassment, doxxing, or misuse of mission tools removes access and reputation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. TOKEN ROLE & UTILITIES */}
      <section id="token-role" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">07. Token Role & Utilities</span>
        </div>
        
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="staccato-line">A lobby only works if its pressure can move.</span>
              <span className="staccato-line">Move through people.</span>
              <span className="staccato-line">Move through missions.</span>
              <span className="staccato-line">Move through resources.</span>
            </div>
            
            <div className="space-y-1">
              <span className="staccato-line">But movement needs coordination.</span>
              <span className="staccato-line">And coordination needs a medium.</span>
            </div>
            <div className="space-y-1">
              <span className="staccato-line font-bold text-white">The UFO ARMY Token—</span>
              <span className="staccato-line">a Solana SPL utility token—</span>
              <span className="staccato-line font-bold text-white">is that medium.</span>
            </div>
          </div>

          <div className="bg-zinc-900 p-10 rounded border border-zinc-800 text-center space-y-6">
            <h3 className="text-cyan-400 font-display text-2xl uppercase tracking-tighter">Core Principle: Lobby, Not Lottery</h3>
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="space-y-1 font-semibold text-white">
                <p>The token is a tool, not a wager.</p>
                <p>It coordinates missions.</p>
                <p>It verifies contribution.</p>
                <p>It enables governance.</p>
              </div>
              <p className="text-zinc-400 italic">It is a way to coordinate work, route value, and verify contribution. It is not equity, not profit share, not ownership. Nor is it a claim on any asset or revenue.</p>
              <p className="text-zinc-400 italic">Its purpose is coordination. Everything else is noise.</p>
              
            </div>
          </div>
          <h3 className="text-white font-display text-xl uppercase tracking-tighter pt-4">Token Utilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-cyan-400 font-display text-lg uppercase tracking-widest">Access</h4>
              <p className="text-sm font-semibold text-white">Access in UFO ARMY is about alignment.</p>
              <div className="space-y-1 text-sm">
                <span className="staccato-line">Most work stays out in public. As it should.</span>
                <span className="staccato-line">But some moments require coordination — briefings, task assignment, specialized teams. So some participation must be gated:</span>
              </div>
              <ul className="wp-list text-sm text-zinc-400">
                <li>Mission briefings and operational channels</li>
                <li>Toolkits and aligned messaging assets</li>
                <li>Task-claim systems (to avoid duplication and drift)</li>
                <li>FOIA teams, translation groups, analysis units, chapter leads</li>
              </ul>
              <p className="text-sm italic text-zinc-400">Access is <strong>earned</strong>, not bought. Reputation unlocks responsibility. The token signals presence; reputation signals trust.</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-cyan-400 font-display text-lg uppercase tracking-widest">Rewards</h4>
              <p className="text-sm font-semibold text-white">Movements die when work is unseen, untracked, and unrewarded. Rewards prevent that.</p>
              <p className="text-sm">Tokens are earned for:</p>
              <ul className="wp-list text-sm text-zinc-400">
                <li>Filing FOIAs and integrating releases</li>
                <li>Translation and research synthesis</li>
                <li>Verified campaign output</li>
                <li>Chapter work, events, and community operations</li>
              </ul>
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded space-y-1">
                <p className="font-bold text-white text-xs uppercase tracking-widest mb-4">One rule: Work in; tokens out.</p>
                <div className="text-sm italic text-zinc-400">
                  <p>No passive yield. No speculation. Only contribution: from FOIA operators, translators, analysts, organizers... Anyone who gives the system motion is rewarded.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-cyan-400 font-display text-lg uppercase tracking-widest">Governance</h4>
              <p className="text-sm font-semibold text-white">Pressure without direction dissipates. Governance aims it.</p>
              <p className="text-sm">Token holders direct:</p>
              <ul className="wp-list text-sm text-zinc-400">
                <li>DAF allocations</li>
                <li>Mission priorities</li>
                <li>Parameter changes within strict limits</li>
              </ul>
              <div className="text-sm italic text-zinc-400">
                <p>This is Governance as routing. And the outcome is simple: Pressure lands where it counts — where it produces the most leverage.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-cyan-400 font-display text-lg uppercase tracking-widest">Commerce</h4>
              <p className="text-sm font-semibold text-white">All business, no levity, and everyone falls asleep. Nothing runs on pure grind.</p>
              <p className="text-sm">The token can provide:</p>
              <ul className="wp-list text-sm text-zinc-400">
                <li>Discounts or access to events, conferences, and screenings</li>
                <li>Discounts on UFO ARMY merch and publications</li>
                <li>Access or preferential terms to aligned partner tools or services</li>
              </ul>
              <p className="text-sm italic text-zinc-400">These perks exist to keep the ecosystem engaging. To make participation feel less like punching a clock. To give people reasons to show up between missions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 08. UTILITY IN ACTION — MISSIONS */}
      <section id="missions" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">08. Utility in Action — Missions</span>
        </div>
        
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-white font-semibold">Real-world missions.</p>
              <p>These are where the token’s role shows itself best.</p>
            </div>
            <div className="space-y-1">
              <p className="text-white font-semibold">Missions include:</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-cyan-400 uppercase tracking-widest">
              <div className="border border-zinc-800 p-3 rounded">FOIA Push</div>
              <div className="border border-zinc-800 p-3 rounded">Content Wave</div>
              <div className="border border-zinc-800 p-3 rounded">Translation Drive</div>
              <div className="border border-zinc-800 p-3 rounded">Chapter Rollout</div>
            </div>

            <div className="space-y-1 pt-4">
              <p>Each one is built the same.</p>
              <p>Clear objectives.</p>
              <p>Defined boundaries.</p>
              <p>Reputation and rewards anchored in token infrastructure.</p>
            </div>

            <div className="space-y-1 pt-4">
              <p>What follows is just a taste—</p>
              <p>Three example UFO Army mission briefings.</p>
            </div>
          </div>

          {/* MISSION #1 */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-lg overflow-hidden">
            <div className="bg-zinc-900 px-6 py-4 flex justify-between items-center border-b border-zinc-800">
              <h3 className="text-white font-bold">Example Mission #1 – FOIA Strike Team</h3>
              <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-mono font-bold px-2 py-1 rounded border border-emerald-500/30 uppercase tracking-widest">Active Status</span>
            </div>
            <div className="p-8 space-y-8">
              <div className="space-y-2">
                <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Objective</h4>
                <p className="text-white leading-relaxed">Apply targeted pressure to force new information into the public domain by filing coordinated, high-quality FOIA requests targeting agencies and programs linked to active leads.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Mission Resources</h4>
                  <p className="text-sm text-white">Participants receive:</p>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Target list (agencies, program names, document categories)</li>
                    <li>Jurisdiction-specific FOIA templates</li>
                    <li>Filing instructions and timelines</li>
                    <li>Prior FOIA outcomes and known exemptions</li>
                    <li>Legal advisor notes for escalation paths</li>
                    <li>Dedicated verification channel</li>
                    <li>Evidence Base upload interface</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">How to Participate</h4>
                  <ol className="list-decimal list-outside ml-6 space-y-3 text-sm text-zinc-400">
                    <li><strong className="text-white">Claim a Task:</strong> Stake a small token amount to claim a filing slot. Stake is refundable on verified completion.</li>
                    <li><strong className="text-white">File the Request:</strong> Follow mission guidelines and use the provided template. Submit the request to the agency and retain all confirmations.</li>
                    <li><strong className="text-white">Upload Proof:</strong> Deposit filing receipts, email confirmations, or digital timestamps into the mission portal. This triggers the verification queue.</li>
                    <li><strong className="text-white">Respond to the Response:</strong> When the agency replies (denial, partial, or full release), upload the response, flag potential exemptions, and route any released documents to the Integration Team</li>
                  </ol>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-zinc-900">
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Verification & Rewards</h4>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Token rewards are issued from the mission’s FOIA bounty pool</li>
                    <li>You earn a reputation badge (FOIA Operator I / II / III)</li>
                    <li>High-quality submissions elevate you to higher-impact missions</li>
                  </ul>
                  <p className="text-sm text-zinc-400 italic">Verification is handled by a small, trained coordinator group.</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Impact Metrics</h4>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Total FOIA filings and jurisdictions covered</li>
                    <li>Number and quality of releases</li>
                    <li>New leads generated</li>
                    <li>Media references or policymaker responses</li>
                    <li>Follow-on actions triggered by the documents</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* MISSION #2 */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-lg overflow-hidden">
            <div className="bg-zinc-900 px-6 py-4 flex justify-between items-center border-b border-zinc-800">
              <h3 className="text-white font-bold">Example Mission #2 – Viral Disclosure Wave</h3>
              <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-mono font-bold px-2 py-1 rounded border border-emerald-500/30 uppercase tracking-widest">Active Status</span>
            </div>
            <div className="p-8 space-y-8">
              <div className="space-y-2">
                <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Objective</h4>
                <p className="text-white leading-relaxed">Deploy synchronized, high-impact content to concentrate public attention around hearings, report drops, testimonies, and other key disclosure moments to shape public narratives and force institutional acknowledgment.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Mission Resources</h4>
                  <p className="text-sm text-white">Participants receive:</p>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Campaign timing window (launch, peak, sustain)</li>
                    <li>Pre-built content assets: threads, clips, visuals, translations</li>
                    <li>Messaging guidelines and talking points</li>
                    <li>Regional distribution recommendations</li>
                    <li>Hashtag coordination and posting cadence</li>
                    <li>Analytics dashboard for reach verification</li>
                    <li>Media escalation toolkit (tag maps, journalist contact matrix)</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">How to Participate</h4>
                  <ol className="list-decimal list-outside ml-6 space-y-3 text-sm text-zinc-400">
                    <li><strong className="text-white">Join the Campaign:</strong> Enter the mission and receive your assigned content pack.</li>
                    <li><strong className="text-white">Deploy Assets:</strong> Post content within the synchronized launch window using mission guidelines.</li>
                    <li><strong className="text-white">Demonstrate Impact:</strong> Upload screenshots, analytics exports, or verified engagement data to the mission portal.</li>
                    <li><strong className="text-white">Amplify:</strong> React, translate, subtitle, or stitch approved mission content to support regional reach.</li>
                  </ol>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-zinc-900">
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Verification & Rewards</h4>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Token rewards issued from the campaign bounty pool</li>
                    <li>Reputation badges (Signal Operator I / II / III) for high-impact participants</li>
                    <li>Elevated access to future high-priority communication missions</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Impact Metrics</h4>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Total mission-wide reach and engagement</li>
                    <li>Number of translated variations and regions covered</li>
                    <li>Media references or policymaker reactions</li>
                    <li>Traffic generated to relevant documents or testimonies</li>
                    <li>Measurable shifts in public sentiment during the window</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* MISSION #3 */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-lg overflow-hidden">
            <div className="bg-zinc-900 px-6 py-4 flex justify-between items-center border-b border-zinc-800">
              <h3 className="text-white font-bold">Example Mission #3 – Chapter Founders Program</h3>
              <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-mono font-bold px-2 py-1 rounded border border-emerald-500/30 uppercase tracking-widest">Active Status</span>
            </div>
            <div className="p-8 space-y-8">
              <div className="space-y-2">
                <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Objective</h4>
                <p className="text-white leading-relaxed">Establish local chapters to expand the civilian lobby’s footprint, host in-person events, build community capacity, and create sustained regional pressure supporting the broader mission.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Mission Resources</h4>
                  <p className="text-sm text-white">Participants receive:</p>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Chapter starter kit (branding, event templates, outreach materials)</li>
                    <li>Screening and meetup guides</li>
                    <li>Localized translation assets</li>
                    <li>Safety, conduct, and operational guidelines</li>
                    <li>Chapter management dashboard (attendance, events, missions)</li>
                    <li>Access to Chapter Leads coordination channels</li>
                    <li>Eligibility for DAF-backed microgrants</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">How to Participate</h4>
                  <ol className="list-decimal list-outside ml-6 space-y-3 text-sm text-zinc-400">
                    <li><strong className="text-white">Signal Commitment:</strong> Stake tokens to apply for chapter founder status.</li>
                    <li><strong className="text-white">Launch an Event:</strong> Host a meetup, screening, panel, or outreach session using provided materials.</li>
                    <li><strong className="text-white">Document Activity:</strong> Upload attendance logs, photos, summaries, and outcomes to the mission portal.</li>
                    <li><strong className="text-white">Build Momentum:</strong> Hold recurring events, onboard members, or partner with local organizations.</li>
                  </ol>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-zinc-900">
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Verification & Rewards</h4>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Token rewards scaled to attendance and mission relevance</li>
                    <li>Chapter Leader reputation badges (Tier I / II / III)</li>
                    <li>Priority access to future regional missions and grant rounds</li>
                  </ul>
                  <p className="text-sm text-zinc-400 italic">Verification is handled by Chapter Support coordinators.</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-cyan-400 font-mono uppercase tracking-widest">Impact Metrics</h4>
                  <ul className="wp-list text-sm text-zinc-400">
                    <li>Number and consistency of events held</li>
                    <li>Attendance growth and regional engagement</li>
                    <li>New contributors onboarded</li>
                    <li>Local media mentions or partnerships</li>
                    <li>Chapter longevity and sustained activity levels</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09. TOKEN SPECIFICATIONS & ALLOCATIONS */}
      <section id="specifications" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">09. Token Specifications & Allocations</span>
        </div>
        
        <div className="space-y-12">
          <div className="space-y-1">
            <span className="staccato-line">Specs determine capability.</span>
            <span className="staccato-line">Allocations determine incentives.</span>
            <span className="staccato-line">Clarity on both keeps the movement aligned.</span>
            <span className="staccato-line">These details form the baseline the Army depends on.</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
            <div className="space-y-6">
              <h3 className="text-white font-display text-xl uppercase tracking-tighter border-b border-zinc-800 pb-2">Token Specifications</h3>
              <div className="bg-zinc-950 p-6 rounded space-y-4 font-mono text-sm">
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase">Token Name</span>
                  <span className="text-white">UFO ARMY</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase">Symbol</span>
                  <span className="text-cyan-400 font-bold">$UFO</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase">Chain</span>
                  <span className="text-white">Solana</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase">Standard</span>
                  <span className="text-white">SPL</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase">Total Supply</span>
                  <span className="text-white font-bold">1,000,000,000</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase">Tax</span>
                  <span className="text-white">0%</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span className="text-zinc-400 uppercase">Supply Model</span>
                  <span className="text-white">Fixed</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400 uppercase">Type</span>
                  <span className="text-white">Utility + Governance</span>
                </div>
              </div>
              
              <div className="p-6 bg-zinc-900 rounded space-y-4">
                <h4 className="text-cyan-400 font-mono text-[24px] uppercase tracking-[0.2em]">Primary Functions</h4>
                <ul className="text-sm space-y-2 text-zinc-300">
                  <li>● Access to coordination tools and missions infrastructure.</li>
                  <li>● Task-staking to prevent duplication and surface serious contributors.</li>
                  <li>● Reward verified work across the ecosystem.</li>
                  <li>● Governance participation within defined limits.</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-white font-display text-xl uppercase tracking-tighter border-b border-zinc-800 pb-2">Allocation Overview</h3>
              <div className="overflow-hidden border border-zinc-800 rounded">
                <table className="w-full text-left font-mono text-[14px]">
                  <thead className="bg-zinc-900 text-zinc-400 uppercase">
                    <tr>
                      <th className="p-3">Category</th>
                      <th className="p-3">Share</th>
                      <th className="p-3">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900">
                    <tr>
                      <td className="p-3 text-white font-bold">Community & Ecosystem</td>
                      <td className="p-3 text-cyan-400">30%</td>
                      <td className="p-3 text-zinc-400">Mission rewards, contributor incentives, chapter support, research operations</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-white font-bold">Treasury</td>
                      <td className="p-3 text-cyan-400">20%</td>
                      <td className="p-3 text-zinc-400">Long-term operational stability, bridges across volatility and unexpected demand</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-white font-bold">Team & Advisors</td>
                      <td className="p-3 text-cyan-400">15%</td>
                      <td className="p-3 text-zinc-400">Long-vested accountability-first allocation for builders and strategic advisors</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-white font-bold">Staking Rewards</td>
                      <td className="p-3 text-cyan-400">15%</td>
                      <td className="p-3 text-zinc-400">Incentives tied to active coordination and verifiable contribution (not passive yield)</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-white font-bold">Marketing & Partnerships</td>
                      <td className="p-3 text-cyan-400">10%</td>
                      <td className="p-3 text-zinc-400">Targeted visibility and strategic collaborations to maximize mission impact</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-white font-bold">Liquidity Pool</td>
                      <td className="p-3 text-cyan-400">10%</td>
                      <td className="p-3 text-zinc-400">Functional market liquidity to support entry/exit without distortion</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. TOKENOMICS & DESIGN PHILOSOPHY */}
      <section id="philosophy" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">10. Tokenomics & Design Philosophy</span>
        </div>
        
        <div className="space-y-8">
          <div className="space-y-1">
            <span className="staccato-line">Every movement fails for the same reason.</span>
            <span className="staccato-line">Misaligned incentives.</span>
          </div>

          <div className="space-y-1">
            <p className="text-white font-bold">If the UFO ARMY Token is going to hold the movement together—missions, chapters, governance—it cannot be loose, interpretive, or optimistic.</p>
            <p className="italic pt-4">This section explains how.</p>
          </div>

          <div className="bg-zinc-900 p-8 rounded border border-zinc-800 space-y-6">
            <h3 className="text-cyan-400 font-display text-2xl uppercase tracking-tighter">Guiding Principle: Lobby, Not Lottery</h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="staccato-line">For decades, public leverage in disclosure has been episodic.</span>
                <span className="staccato-line">Loud for a moment.</span>
                <span className="staccato-line">Silent the next.</span>
              </div>
              <div className="space-y-1">
                <span className="staccato-line">The token exists to change that rhythm.</span>
                <span className="staccato-line">Not as a wager.</span>
                <span className="staccato-line">Not as an extraction scheme.</span>
                <span className="staccato-line">But as a coordination instrument.</span>
              </div>
              <div className="space-y-1">
                <span className="staccato-line">Its purpose is narrow and disciplined.</span>
                <span className="staccato-line">To organize work.</span>
                <span className="staccato-line">To reward contribution.</span>
                <span className="staccato-line">To govern shared resources.</span>
              </div>
              <div className="space-y-1">
                <span className="staccato-line">Nothing more. Nothing less.</span>
                <span className="staccato-line">Nothing speculative.</span>
                <span className="staccato-line">Nothing but structure built to endure.</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-12 pt-8">
            <div className="space-y-4">
              <h3 className="text-white font-display text-xl uppercase tracking-tighter border-b border-zinc-800 pb-2">Design Principles</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-cyan-400 font-bold mb-1">Community-First Allocation</h4>
                  <p className="text-sm">The largest share of supply is reserved for work. Missions, chapters, translators, FOIA operators, researchers. Tokens follow contribution. Issuance follows action.</p>
                </div>
                <div>
                  <h4 className="text-cyan-400 font-bold mb-1">A Defined DAF Reserve</h4>
                  <p className="text-sm">The Disclosure Action Fund (DAF) receives two things. A fixed allocation. And a single mandate—Fund legal pressure, research, journalism, and chapter infrastructure.</p>
                  <p className="text-xs text-zinc-400 italic mt-2">It is not a yield pool. It is not holder income. It is the movement’s war chest.</p>
                </div>
                <div>
                  <h4 className="text-cyan-400 font-bold mb-1">Measured, Long-Vested Team Allocation</h4>
                  <p className="text-sm">Teams that can exit don’t build movements. Vesting stretches years with meaningful cliffs. Governance rights are tied to token and reputation holdings.</p>
                </div>
                <div>
                  <h4 className="text-cyan-400 font-bold mb-1">Liquidity Without Extraction</h4>
                  <p className="text-sm">Liquidity is functional. Enough for the public to enter and exit. Mechanics must avoid reflexive emissions, yield traps, and mercenary farming.</p>
                </div>
                <div>
                  <h4 className="text-cyan-400 font-bold mb-1">Predictable Emissions</h4>
                  <p className="text-sm">Emissions must remain explicit, rule-bound, and tied to mission budgets. No discretionary mints. No “governance improvisation.” Inflation is a tool, not a surprise.</p>
                </div>
                <div>
                  <h4 className="text-cyan-400 font-bold mb-1">Anti-Capture Architecture</h4>
                  <p className="text-sm">A civilian lobby cannot be captured. Power should disperse over time. Distribution, vesting, and governance thresholds built to prevent single-actor dominance.</p>
                </div>
                <div>
                  <h4 className="text-cyan-400 font-bold mb-1">Compliance by Design</h4>
                  <p className="text-sm">No profit rights. No claims on revenue or assets. No ambiguous utility. The token’s role is narrow—a structure anyone can recognize, and a purpose contributors can trust.</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-white font-display text-xl uppercase tracking-tighter border-b border-zinc-800 pb-2">Value Circulation Loop</h3>
              <p className="italic">A lobby is only as strong as its flywheel. Here, the loop is simple, deliberate, and closed.</p>
              
              <div className="space-y-4 font-mono border-l border-zinc-900 pl-8 relative">
                <div className="relative">

                  <h4 className="text-cyan-400 uppercase font-bold mb-2">1. Recruits Acquire or Earn Tokens</h4>
                  <p className="text-[14px] leading-relaxed">Entry is open, but not equal. Some will arrive through the open market. This is okay. But most will earn their way in: FOIA drives, research work, content campaigns. This is preferred.</p>
                </div>
                <div className="relative">

                  <h4 className="text-cyan-400 uppercase font-bold mb-2">2. Tokens Are Used in the Ecosystem</h4>
                  <p className="text-[14px] leading-relaxed">Once acquired, tokens don’t sit still. They are staked or spent for access: To claim tasks, join missions, and participate in campaigns. To filter noise and cast votes that steer DAF allocations.</p>
                </div>
                <div className="relative">

                  <h4 className="text-cyan-400 uppercase font-bold mb-2">3. Impact Is Created</h4>
                  <p className="text-[14px] leading-relaxed">Usage produces output that the world can feel: New document releases, structured investigations, chapter expansions. A movement and a growing evidence base that institutions cannot ignore.</p>
                </div>
                <div className="relative">

                  <h4 className="text-cyan-400 uppercase font-bold mb-2">4. The Movement Grows</h4>
                  <p className="text-[14px] leading-relaxed">With impact comes awareness. And with awareness, the movement grows: Chapters strengthen, missions multiply, and data deepens. The lobby becomes harder to ignore and harder to dismiss.</p>
                </div>
                <div className="relative">

                  <h4 className="text-cyan-400 uppercase font-bold mb-2">5. Resources Replenish the System</h4>
                  <p className="text-[14px] leading-relaxed">With growth comes return: Partner contributions, donations, and revenue. It all replenishes the DAF. Governance then reallocates the resources, and the next cycle begins with more leverage than the last.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. PARTICIPANT ROLES & PARTNERSHIP DESIGN */}
      <section id="roles" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">11. Participant Roles & Partnership Design</span>
        </div>
        
        <div className="space-y-8">
          <div className="space-y-1">
            <span className="staccato-line">A movement is only as strong as the actors inside it.</span>
            <span className="staccato-line">The people. The chapters.</span>
            <span className="staccato-line">The institutions that align with the mission and add weight to the pressure.</span>
            <span className="staccato-line italic font-bold text-white py-4">If incentives shape behavior, who participates — and how — shapes the movement.</span>
            <span className="staccato-line">This is that architecture.</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-zinc-950 p-6 border border-zinc-900 rounded space-y-4">
              <h4 className="text-white font-bold">Individual Contributors</h4>
              <p className="text-xs text-zinc-400 uppercase font-mono tracking-widest">Researchers. Translators. FOIA operators. Content teams. Organizers.</p>
              <p className="text-sm">Contributors earn the largest share of mission rewards. They accumulate reputation. They form the bulk of the movement. The token rewards action and results. The work defines the holder.</p>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 rounded space-y-4">
              <h4 className="text-white font-bold">Chapters (“Cells / Squadrons”)</h4>
              <p className="text-xs text-zinc-400 uppercase font-mono tracking-widest">Local structures convert online coordination into real-world pressure.</p>
              <p className="text-sm">Chapters receive token-denominated starter grants from the DAF. In return, they deliver measurable outputs. Events, outreach, localized missions. The token enforces accountability.</p>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 rounded space-y-4">
              <h4 className="text-white font-bold">Core Builders & Stewards</h4>
              <p className="text-xs text-zinc-400 uppercase font-mono tracking-widest">Technical staff, legal operators, and coordination leads. Maintainers of the machine.</p>
              <p className="text-sm">The movement needs these people to stick around and stay aligned. Their allocations are long-vested. They do not receive special governance rights. They live the same structure as everyone else.</p>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 rounded space-y-4">
              <h4 className="text-white font-bold">Advisors & Expert Circles</h4>
              <p className="text-xs text-zinc-400 uppercase font-mono tracking-widest">Legal specialists. Former officials. Analysts. Scientists. Journalists.</p>
              <p className="text-sm">They review proposals, advise on ethics, strategy, and feasibility. They host briefings. But they do not steer the treasury. They do not command governance. Their role is guidance, not control.</p>
            </div>
            <div className="bg-zinc-950 p-6 border border-zinc-900 rounded space-y-4 md:col-span-2">
              <h4 className="text-white font-bold">Partners</h4>
              <p className="text-xs text-zinc-400 uppercase font-mono tracking-widest">Media groups, research labs, NGOs, conferences, and data providers.</p>
              <p className="text-sm">Partnership is an exchange of force. They bring expertise, infrastructure, and distribution. Partners may co-develop investigations, host forums, or run data-collection projects. If aligned, each side strengthens the other. But UFO ARMY is not an “audience for rent.”</p>
              <p className="text-sm italic text-zinc-400 border-t border-zinc-900 pt-2">Partners must have a record for quality work and seriousness. Alignment must exist on disclosure, ethical standards, and mutual value. If the collaboration increases pressure, it continues. If it weakens it, it ends.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. GOVERNANCE */}
      <section id="governance" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">12. Governance</span>
        </div>
        
        <div className="space-y-8">
          <div className="space-y-1">
            <span className="staccato-line">A lobby is a long-term structure.</span>
            <span className="staccato-line">It needs visibility. It needs rules.</span>
            <span className="staccato-line">It needs a way to make decisions that outlast individual contributors.</span>
            <span className="staccato-line">It also needs a path for power to shift—</span>
            <span className="staccato-line">steadily and deliberately—</span>
            <span className="staccato-line">from the founding team to the Army itself.</span>
            <span className="staccato-line italic text-zinc-400 pt-4">This is that path.</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <div className="space-y-4">
              <h3 className="text-white font-display text-2xl uppercase border-b border-zinc-800 pb-2">Principles</h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Mission-first</strong>
                  Governance exists to advance disclosure. Every mechanism, vote, and allocation must serve that purpose. No personal agendas, token games, or short-term noise allowed.
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Transparency by default</strong>
                  A lobby earns credibility by showing its work. All decisions, rationales, treasury movements, and voting outcomes remain visible, documented, and reviewable.
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Hybrid weighting: token + reputation</strong>
                  Tokens represent skin in the game. Reputation represents contribution and expertise. Neither alone creates a credible movement.
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Safeguards against capture</strong>
                  No single actor should be able to steer the movement. Distribution caps, vesting, and reputation gates prevent that.
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Non-Violence & Responsibility</strong>
                  Governance is not a weapon. No missions driven by anger. No doxxing, intimidation, or manufactured pressure. Cross the line, and the structure responds.
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Staged Decentralization</strong>
                  Power is intentionally concentrated at the start. From there, it expands as capacity grows. Governance widens when the movement can carry it without capture or collapse.

                </li>
              </ul>
            </div>

          <div className="bg-cyan-400/10 border border-cyan-400/30 text-sm p-8 rounded-lg mt-12 space-y-6">
            <h3 className="text-cyan-400 font-display text-2xl uppercase tracking-tighter">The UFO ARMY Charter</h3>
            <div className="space-y-1">
              <span className="staccato-line">Every movement needs a direction.</span>
              <span className="staccato-line">For UFO ARMY, that direction is the Charter.</span>
              <span className="staccato-line">It defines what the Army is for, and what it will never become.</span>
              <span className="staccato-line">It grounds contributor conduct and chapter standards.</span>
              <span className="staccato-line">It guides all major governance decisions.</span>
              <span className="staccato-line">Nothing moves outside its frame.</span>
            </div>

            <div className="space-y-1">
              <span className="staccato-line">The founders draft it.</span>
              <span className="staccato-line">The early Army ratifies it.</span>
              <span className="staccato-line">From then on, governance doesn’t invent principles.</span>
              <span className="staccato-line">It interprets.</span>
            </div>

            <div className="space-y-1">
              <span className="staccato-line">Amendments are possible, yes.</span>
              <span className="staccato-line">But they’re hard.</span>
              <span className="staccato-line">High quorum. Supermajority.</span>
              <span className="staccato-line">Broad reputational support.</span>
              <span className="staccato-line">The Charter evolves only when the movement is strong enough to carry the change.</span>
            </div>

            <div className="space-y-1">
              <span className="staccato-line">It is the constitutional core of the lobby.</span>
              <span className="staccato-line">It prevents drift.</span>
              <span className="staccato-line">It prevents capture.</span>
              <span className="staccato-line">It keeps the mission intact as power decentralizes around it.</span>
            </div>
          </div>

            <div className="space-y-4">
              <h3 className="text-white font-display text-2xl uppercase border-b border-zinc-800 pb-2">Structure</h3>
              <p className="text-sm italic text-zinc-400 uppercase">At maturity, governance rests on four pillars:</p>
              <ul className="space-y-4 text-sm">
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Core Team (Operations & Product)</strong>
                  The system’s operators. They build tools, manage infrastructure. They are service providers, subject to oversight and replacement.
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Community Council (Strategy & Oversight)</strong>
                  A rotating body of trusted contributors. They curate proposals, review strategic priorities, and uphold the Charter.
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Disclosure Action Fund (DAF) Stewards</strong>
                  A subset of Core Team and Council members. They hold multisig control over the DAF. Their AUTHORITY IS NARROW: they must follow rules and budgets.
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Contributors & Chapters</strong>
                  The Army itself. They propose missions, debate outcomes, execute tasks, accumulate reputation, and vote.
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-display text-2xl uppercase border-b border-zinc-800 pb-2">Mechanics</h3>
              <p className="text-sm italic text-zinc-400 uppercase">Governance is continuous and iterative. The lifecycle is simple:</p>
              <ul className="space-y-4 text-sm">
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Step 1 — Signal</strong>
                  <div className="staccato-line">A member signals a direction.</div>
                  <div className="staccato-line italic">“Launch FOIA Strike v2.”</div>
                  <div className="staccato-line italic">“Fund Documentary X.”</div>
                  <div className="staccato-line italic">“Adjust mission reward weights.”</div>
                  <div className="staccato-line">Reputation and token thresholds limit spurious transmissions.</div>
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Step 2 — Review</strong>
                  <div className="staccato-line">The Council tests each proposal.</div>
                  <div className="staccato-line">Is it legal?</div>
                  <div className="staccato-line">Is it technically possible?</div>
                  <div className="staccato-line">Is it strategically aligned?</div>
                  <div className="staccato-line">If it passes muster, the community steps in.</div>
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Step 3 — Refinement</strong>
                  <div className="staccato-line">Next, the community sharpens each proposal.</div>
                  <div className="staccato-line">Feedback is sought.</div>
                  <div className="staccato-line">Proposals are iterated.</div>
                  <div className="staccato-line">Budgets, timelines, KPIs—</div>
                  <div className="staccato-line">Clarified.</div>
                </li>
                <li>
                  <strong className="text-cyan-400 block uppercase text-sm mb-1">Steps 4-6 — Vote, Execute, Post-Mortem</strong>
                  <div className="staccato-line">Now, <strong>UFO ARMY</strong> votes.</div>
                  <div className="staccato-line">If approved, the stewards execute.</div>
                  <div className="staccato-line">Then, the movement learns.</div>
                  <div className="staccato-line">What worked?</div>
                  <div className="staccato-line">What didn’t?</div>
                  <div className="staccato-line">And what must change next time?</div>
                </li>
              </ul>
            </div>
          </div>


          <div className="bg-cyan-400/10 border border-cyan-400/30 text-sm p-8 rounded-lg mt-12 space-y-6">
            <h3 className="text-cyan-400 font-display text-2xl uppercase tracking-tighter">Voting Inputs</h3>
            <div className="space-y-1">
              <p className="text-lg italic text-zinc-400 uppercase pb-4">Two forces shape voting:</p>
              <span className="staccato-line"><strong>Token Weight:</strong> Signals commitment.</span>
              <span className="staccato-line"><strong>Reputation Weight:</strong> Signlas credibility.</span>
            </div>

            <div className="space-y-1">
              <span className="staccato-line"><strong>Most votes</strong> are simple—</span>
              <span className="staccato-line italic">“One token, one vote.”</span>
              <span className="staccato-line">But not all votes are equal.</span>
            </div>

            <div className="space-y-1">
              <span className="staccato-line">For <strong>sensitive topics</strong>—</span>
              <span className="staccato-line">Whistleblower handling, ethics, and conduct rules—</span>
              <span className="staccato-line">Reputation carries additional weight.</span>
            </div>

            <div className="space-y-1">
              <span className="staccato-line"><strong>Tokens</strong> guide the broad direction.</span>
              <span className="staccato-line"><strong>Reputation</strong> stabilizes the sensitive decisions.</span>
              <span className="staccato-line">Together, they keep the lobby democratic and competent.</span>
            </div>
          </div>


          <h3 className="text-white font-display text-2xl uppercase border-b border-zinc-800 pb-2">Governance Stages</h3>
          
          <div className="bg-zinc-900 p-8 rounded border border-zinc-800 space-y-8 mt-12">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-8 text-sm">
              <div className="space-y-3">
                <h4 className="text-cyan-400 font-bold uppercase tracking-widest text-lg">Stage 0 — Launch</h4>
                <p className="text-zinc-400 italic">Build something stable enough to decentralize.</p>
                <p>The foundation must exist before it can be shared, so power begins concentrated. The Core Team sets the legal frame, deploys the token, launches infrastructure and publishes Charter v1.</p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 rounded border border-zinc-800 space-y-8 mt-12">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-8 text-sm">
              <div className="space-y-3">
                <h4 className="text-cyan-400 font-bold uppercase tracking-widest text-lg">Stage 1 — Early Army</h4>
                <p className="text-zinc-400 italic">Controlled expansion without capture.</p>
                <p>Power begins to widen. Carefully. Treasury control shifts — multisig with trusted contributors. Off-chain votes set course for priorities. The first Community Council forms — proven operators, selected by the Core Team, and ratified by the wider Army.</p>                
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 rounded border border-zinc-800 space-y-8 mt-12">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-8 text-sm">
              <div className="space-y-3">
                <h4 className="text-cyan-400 font-bold uppercase tracking-widest text-lg">Stage 2 — Mature Army</h4>
                <p className="text-zinc-400 italic">Core Team shifts from directing to executing.</p>
                <p>Top-down turns bottom-up as power reaches the movement. Reputation gates sensitive votes. On-chain voting governs major ones. The Community Council now stands for election, and Charter changes demand high quorum and a supermajority.</p>
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* 13. ROADMAP */}
      <section id="roadmap" className="scroll-mt-10">
        <div className="section-header">
          <span className="section-number">13. Roadmap</span>
        </div>
        <div className="space-y-12">
          <div className="relative border-l border-zinc-800 ml-4 pl-10 space-y-16">
            <div className="relative">
              <div className="absolute -left-[51px] top-0 w-6 h-6 rounded-full bg-cyan-400 border-4 border-black"></div>
              <h3 className="text-white font-display text-xl uppercase tracking-tighter mb-4">Phase 1 — Mobilize (0–6 Months)</h3>
              <p className="text-lg text-zinc-400 mb-4 font-semibold italic">Lay the groundwork. Make the movement visible. Create points of coordinated action.</p>
              <ul className="wp-list text-sm text-zinc-400 space-y-2">
                <li>Brand and communications go live; Charter published.</li>
                <li>Website relaunch sets mission, token purpose, and core values.</li>
                <li>Token deploys post-legal review; initial multisig treasury created.</li>
                <li>Community channels open; early contributors onboard.</li>
                <li>First missions run as pilots (FOIA mini-campaign, awareness wave).</li>
                <li>Early governance framework released for feedback.</li>
              </ul>
              <p className="mt-4 font-mono text-cyan-400 uppercase"><strong>Outcome:</strong> A coherent identity and movement taking first steps.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[51px] top-0 w-6 h-6 rounded-full bg-cyan-400 border-4 border-black"></div>
              <h3 className="text-white font-display text-xl uppercase tracking-tighter mb-4">Phase 2 — Organize (6–18 Months)</h3>
              <p className="text-lg text-zinc-400 mb-4 font-semibold italic">Scale missions and tools. Build repeatable processes. Structured governance.</p>
              <ul className="wp-list text-sm text-zinc-400 space-y-2">
                <li>Mission Dashboard v2 launches with improved flows and verification.</li>
                <li>Knowledge Base v1 curates documents and research references.</li>
                <li>First Chapter Founders cohort onboarded with starter grants.</li>
                <li>Treasury widens to multisig, trusted contributor control.</li>
                <li>Off-chain polls guide priorities and first Community Council forms.</li>
                <li>DAF pilot grants fund early FOIA, media, and research efforts.</li>
                <li>Initial partnerships established with aligned NGOs and media.</li>
              </ul>
              <p className="mt-4 font-mono text-cyan-400 uppercase"><strong>Outcome:</strong> Infrastructure and chapters grow strong enough to support growth.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[51px] top-0 w-6 h-6 rounded-full bg-cyan-400 border-4 border-black"></div>
              <h3 className="text-white font-display text-xl uppercase tracking-tighter mb-4">Phase 3 — Sustain & Scale (18+ Months)</h3>
              <p className="text-lg text-zinc-400 mb-4 font-semibold italic">Mature governance. Expand the network. Support ambitious, long-horizon work.</p>
              <ul className="wp-list text-sm text-zinc-400 space-y-2">
                <li>On-chain voting becomes standard for major decisions.</li>
                <li>Community Council becomes fully elected and rotating.</li>
                <li>Reputation integrates into sensitive governance decisions.</li>
                <li>Chapters expand globally with coordinated campaigns.</li>
                <li>Large-scale DAF programs begin: multi-year research, media, legal support.</li>
                <li>Advanced tooling and analytics improve mission planning and impact.</li>
                <li>Broader institutional recognition emerges.</li>
              </ul>
              <p className="mt-4 font-mono text-cyan-400 uppercase"><strong>Outcome:</strong> Self-sustaining movement applying pressure at scale.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LEGAL DISCLOSURES */}
      <section id="legal" className="scroll-mt-10 pt-24 border-t border-zinc-900">
        <div className="bg-zinc-950 p-12 rounded border border-zinc-800 space-y-8 font-mono text-xs">
          <h2 className="text-white font-display text-xl uppercase tracking-widest text-center border-b border-zinc-900 pb-8 mb-12">Legal, Compliance & Risk Disclosures</h2>
          
          <div className="space-y-6 text-zinc-400 leading-relaxed">
            <p className="text-zinc-400 font-bold">This section is for informational purposes only. It is not legal, financial, or investment advice. Readers should consult qualified professionals in their own jurisdictions.</p>
            
            <div className="space-y-4">
              <h3 className="text-zinc-300 uppercase font-bold border-l-2 border-zinc-800 pl-4 py-1">Nature of the UFO ARMY Token</h3>
              <p>The UFO ARMY token is intended to function as a <strong>utility and governance token</strong> within the UFO ARMY ecosystem. It is designed to provide access to certain tools, missions, and coordination spaces; incentivize contributions; and participate in governance within defined frameworks. The token:</p>
              <ul className="space-y-2 pl-4">
                <li>● Does <strong>not</strong> represent equity or ownership in any company or legal entity.</li>
                <li>● Does <strong>not</strong> entitle holders to profits, dividends, or revenue shares.</li>
                <li>● Does <strong>not</strong> grant claims on any specific assets or intellectual property.</li>
                <li>● Does <strong>not</strong> by itself confer rights to participate in decision-making bodies outside the framework.</li>
              </ul>
              <p>Any acquisition should be motivated by a desire to <strong>use</strong> it within the ecosystem and <strong>support</strong> the movement, not by an expectation of financial return.</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-zinc-300 uppercase font-bold border-l-2 border-zinc-800 pl-4 py-1">Regulatory & Policy Considerations</h3>
              <p>The treatment of digital assets varies significantly across jurisdictions. In some countries, tokens may be treated as securities, commodities, or regulated products. Disclosure and consumer-protection rules may apply. Tax treatment differs by jurisdiction.</p>
              <p>UFO ARMY will seek professional advice to structure the token consistent with utility-token use cases. However, no guarantee can be given that regulators will classify it as such in all jurisdictions. Prospective participants should seek independent legal and tax advice.</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-zinc-300 uppercase font-bold border-l-2 border-zinc-800 pl-4 py-1">Key Risks</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <p className="text-zinc-400 font-bold uppercase text-[10px]">Market & Volatility Risk</p>
                  <p>Price may be highly volatile. No guarantee of liquidity. Participants may lose some or all value.</p>
                </div>
                <div className="space-y-2">
                  <p className="text-zinc-400 font-bold uppercase text-[10px]">Technical & Security Risk</p>
                  <p>Smart contracts and infrastructure can contain bugs. Vulnerabilities in underlying platforms (Solana) could impair functionality. Users are responsible for private keys.</p>
                </div>
                <div className="space-y-2">
                  <p className="text-zinc-400 font-bold uppercase text-[10px]">Governance & Organizational Risk</p>
                  <p>Outcomes may be controversial or detrimental. Concentration of tokens could lead to governance capture. Parameters may change against preferences of some participants.</p>
                </div>
                <div className="space-y-2">
                  <p className="text-zinc-400 font-bold uppercase text-[10px]">Reputational & Content Risk</p>
                  <p>Disclosure is sensitive and controversial. Misuse of branding or unofficial campaigns may harm the movement. Misinformation may circulate.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-zinc-900">
              <h3 className="text-zinc-300 uppercase font-bold">No Guarantees & Forward-Looking Statements</h3>
              <p>This whitepaper contains <strong>forward-looking statements</strong> including projections and roadmap items. These are based on current assumptions and are subject to uncertainties beyond project control. May prove inaccurate or delayed. Nothing in this document should be interpreted as a guarantee of delivery or promise of future value.</p>
            </div>

            <div className="space-y-4 pt-8 border-t border-zinc-900">
              <h3 className="text-zinc-300 uppercase font-bold">Personal Responsibility</h3>
              <p>By engaging with UFO ARMY, participants acknowledge they have read and understood the nature of the token and risks; they are acting on their own initiative; and they will comply with applicable laws. Participation is voluntary.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
