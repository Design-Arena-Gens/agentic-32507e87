'use client';

import { useMemo, useState } from "react";

type CaseStudy = {
  id: string;
  label: string;
  headline: string;
  clientBackground: string[];
  challenge: string[];
  process: string[];
  solution: string[];
  impact: string[];
  visuals: string[];
  learnings: string[];
};

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "coffee",
    label: "Casablanca Coffee Ritual",
    headline: "Case Study · Mirra Ritual Coffee — Casablanca",
    clientBackground: [
      "Mirra Ritual Coffee is an artisanal roastery born on the edges of Casablanca’s old medina.",
      "The founders wanted to honour Moroccan coffee rituals while speaking to a new generation of nomadic creatives.",
      "They arrived with inconsistent visuals, generic packaging templates, and no story to anchor the experience.",
    ],
    challenge: [
      "They lacked a coherent identity to communicate intimacy, craftsmanship, and ethical sourcing.",
      "Every brand begins with a feeling. Mirra’s feeling was lost between mass-produced aesthetics and muted storytelling.",
      "We needed to orchestrate a visual language that tasted like slow mornings, desert light, and whispered conversations.",
    ],
    process: [
      "I built a mood atlas of vernacular ceramics, hand-dyed textiles, and stills of dawn light over Atlantic rooftops.",
      "Typography explorations travelled from Sufi manuscripts to contemporary editorial titles, searching for a sacred-modern cadence.",
      "The narrative became “brew as ritual” — each cup as an offering, each graphic element as a gesture of welcome.",
    ],
    solution: [
      "Logo: a monogram woven from Arabic and Latin letterforms, forming an endless loop to echo repeated morning ceremonies.",
      "Color system: sunlit saffron, cardamom cream, and midnight indigo — symbols of warmth, spice, and nocturnal introspection.",
      "Typography: a pairing of a humanist serif for poetic headlines and a geometric sans for grounded storytelling.",
      "Visual direction: grainy film textures, intimate still-life photography, and gestural line art inspired by steam dancing above a cup.",
      "Together the identity breathes — slow, premium, and deeply human.",
    ],
    impact: [
      "Mirra now owns a tactile brand experience that feels premium without losing its street-level authenticity.",
      "Launch teasers received 3x more engagement compared to previous posts, and their first weekend pop-up sold out.",
      "New founders reached out asking for collaborations, drawn by the sensorial storytelling.",
    ],
    visuals: [
      "Hero poster blending typography with photographic steam plumes.",
      "Recyclable coffee bags wrapped in saffron gradients and embossed monogram.",
      "Instagram carousel alternating poetic copy with documentary-style photo essays.",
      "Interactive web header showing sunrise light shifting across the logo loop.",
    ],
    learnings: [
      "Designing for feeling demands listening first and sketching second.",
      "When story leads form, even a simple cup becomes a cinematic portal.",
      "This project reaffirmed that premium is not sterile — it is soulful, intentional, and slow.",
    ],
  },
  {
    id: "streetwear",
    label: "Andalusian Streetwear",
    headline: "Case Study · Atlas Lines — Streetwear Collective",
    clientBackground: [
      "Atlas Lines is a nascent streetwear project founded by twin brothers tracing Andalusian heritage through urban narratives.",
      "They came with bold ideas, but their identity was fragmented across moodboard screenshots and DIY logos.",
      "They craved a direction that merged cultural memory with future-forward silhouettes.",
    ],
    challenge: [
      "Without a unified system, every drop felt like a different brand.",
      "They needed clarity: a way to visualise rhythm, rebellion, and rootedness in a single glance.",
      "Every brand begins with a feeling. Atlas needed the feeling of moonlit alleyways, oud chords, and the momentum of youth.",
    ],
    process: [
      "We immersed in archives of Andalusian tiles, cassette mixtapes, and rooftop photography from Tangier to Seville.",
      "Typography studies blended angular kufic references with brutalist letter spacing, crafting an urban chant.",
      "Narrative pillars crystallised: “Echoes”, “Movement”, and “Heritage Remix”.",
    ],
    solution: [
      "Logo: an angular sigil forming interlocking A and L characters, mirroring tile tessellations and street gridlines.",
      "Color palette: obsidian black, oxidised copper, and dusty lilac — the tension between asphalt and desert night skies.",
      "Type system: extended sans with noisy alternates for headlines, paired with a humanist mono for technical garment specs.",
      "Art direction: kinetic blur photography, photocopy textures, and embroidered line art capturing flamenco gestures.",
      "The identity stages fashion as choreography, each piece a verse in their manifesto.",
    ],
    impact: [
      "The rebrand reframed Atlas Lines as a movement, not merely a clothing drop.",
      "Their lookbook pre-orders doubled, and key boutiques in Barcelona requested wholesale meetings.",
      "Community response praised the balance between heritage reverence and contemporary edge.",
    ],
    visuals: [
      "Billboard mockups layered with spray-paint gradients.",
      "Garment tags with copper foil sigil and manifesto copy.",
      "Instagram Reels title cards echoing video subtitles with distorted sans typography.",
      "Interactive web experience featuring scroll-triggered tessellation animations.",
    ],
    learnings: [
      "Streetwear identities thrive when rhythm guides every decision.",
      "Cultural references deserve translation, not replication.",
      "Emotion connects faster than trend cycles; authenticity becomes the premium.",
    ],
  },
  {
    id: "music",
    label: "Ambient Music Label",
    headline: "Case Study · Lune Resonance — Ambient Label",
    clientBackground: [
      "Lune Resonance curates ambient and experimental soundscapes for late-night thinkers and dawn dreamers.",
      "They had hauntingly beautiful tracks but a visual presence that felt generic and algorithm-driven.",
      "They sought an identity that felt like a nocturne whispered into still waters.",
    ],
    challenge: [
      "Digital platforms flattened their identity into grids of mismatched cover art.",
      "Listeners could not feel the connective tissue tying releases together.",
      "Every brand begins with a feeling. Lune’s feeling was the hush between notes, the breath before the light returns.",
    ],
    process: [
      "We mapped synesthetic moods: lunar tides, foggy forests, analog synth diagrams.",
      "Typography experiments flirted with stretched serifs and expanded sans forms to echo reverb trails.",
      "The story emerged: “Echoing intimacy” — a label as a safe harbor for sonic introspection.",
    ],
    solution: [
      "Logo: an eclipse mark with modular rings, revealing subtle motion when animated with audio frequencies.",
      "Color system: grayscale moonlight layered with petrol blues and muted lavender, symbolising depth and dusk.",
      "Type: ethereal high-contrast serif for track titles, supported by a calm grotesque for metadata.",
      "Visual direction: macro shots of reflective surfaces, long-exposure photography, and translucent gradients.",
      "The identity now listens to the music — spacious, cinematic, and quietly magnetic.",
    ],
    impact: [
      "The label’s Bandcamp refresh led to a 45% increase in first-week downloads per release.",
      "Playlists featuring the new artwork experienced longer average listen durations.",
      "Artists now reference Lune Resonance as a visual benchmark when pitching collaboration ideas.",
    ],
    visuals: [
      "Vinyl sleeves with holographic overprint of the eclipse mark.",
      "Projection-mapped live sessions with the modular ring animation reacting to sound.",
      "Spotify canvas animations showing tidal gradients ebbing with the beat.",
      "Press kit PDF blending lyrical copy with mist-laced photography.",
    ],
    learnings: [
      "Sound directs colour; listening is a design tool.",
      "Minimal elements can still tell expansive stories when guided by emotion.",
      "This project reaffirmed that restraint is not empty — it is intentional silence.",
    ],
  },
];

const MASTER_PROMPT = `You are a creative strategist and brand identity expert.
I want you to create a full, detailed branding case study for my creative offer: art direction, identity design, typography, color system, and artistic storytelling for new brands.

My positioning:
I help new brands express their soul visually through a coherent, emotional identity.
My visual universe is artistic, introspective, and premium (inspired by versopic.human — Moroccan, human-centered, and ethical).
My target clients are new founders, fashion projects, artistic brands, and small startups that want a strong visual direction.

Your task:
Create a fictional but realistic case study showing what I could deliver for a real client.

The case study must include the following sections:
1. Client Background
Describe the type of brand (e.g., a sustainable clothing brand, a design studio, a music label, etc.)
Explain their initial problem or lack of visual direction.

2. Challenge
What was missing? (brand consistency, unclear visual message, lack of identity, etc.)
Describe what emotional or aesthetic issue the brand faced.

3. Creative Process
Describe the exploration phase (moodboard, tone, creative research).
Explain the choice of typography, colors, and artistic style.
Mention the story behind the brand’s artistic direction.

4. Solution / Outcome
Show what the final identity looked like:
Logo concept and meaning
Color palette and symbolism
Typography choice and how it supports the message
Visual direction (textures, photography style, art direction)
Explain how these elements transformed the brand’s perception.

5. Result / Impact
Describe the brand’s transformation: how it now feels more coherent, premium, and human.
Mention hypothetical outcomes (increase in engagement, recognition, or emotional impact).

6. Visual Presentation Ideas (optional)
Suggest what visuals or mockups could be shown (e.g., posters, hoodie mockups, IG visuals, web headers).

7. Key Learnings / Artistic Message
Summarize what this project taught about creating identity through emotion and artistic depth.

Tone and Style:
Write in a cinematic, storytelling tone, mixing strategy and art.
Use short, impactful sentences.
Feel free to add emotional storytelling (as if it were a short film about visual identity).
Include small poetic lines like “Every brand begins with a feeling.”

Optional variables:
Choose one industry for each study (ex: streetwear, music, coffee, architecture, perfume, etc.)
Make it realistic, so it can attract similar clients to my offer.

Output: a complete written case study ready to publish on my website or Instagram carousel.`;

export default function Home() {
  const [selectedId, setSelectedId] = useState<string>(CASE_STUDIES[0]?.id);
  const [copied, setCopied] = useState(false);

  const activeCaseStudy = useMemo(
    () => CASE_STUDIES.find((study) => study.id === selectedId) ?? CASE_STUDIES[0],
    [selectedId],
  );

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(MASTER_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-slate-100 text-slate-900">
      <header className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="space-y-6">
          <p className="uppercase tracking-[0.35em] text-xs text-slate-500">
            Brand Narrative Toolkit
          </p>
          <h1 className="text-4xl font-semibold leading-[1.1] sm:text-5xl">
            Craft cinematic case studies that feel like art direction manifestos.
          </h1>
          <p className="max-w-3xl text-lg text-slate-600 sm:text-xl">
            Copy the master prompt, adapt the industry, and let your next case study bloom with
            Moroccan warmth and premium storytelling. Below, explore a living example to sense the
            rhythm, tone, and emotional depth your clients will feel.
          </p>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24">
        <section className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-lg shadow-rose-100/40 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-slate-800">
                Master Prompt — Ready to Paste
              </h2>
              <button
                onClick={handleCopyPrompt}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-rose-300 hover:text-rose-500"
              >
                {copied ? "Copied ✓" : "Copy Prompt"}
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Swap the industry line each time to commission a new fictional case study from your
              AI partner.
            </p>
            <div className="mt-6 rounded-2xl bg-slate-950/90 p-6 text-sm leading-relaxed text-slate-100 shadow-inner shadow-amber-100/10">
              <pre className="whitespace-pre-wrap break-words font-mono text-[11.5px] leading-relaxed md:text-xs">
                {MASTER_PROMPT}
              </pre>
            </div>
          </div>

          <aside className="flex flex-col justify-between rounded-3xl border border-slate-200/70 bg-white/70 p-8 shadow-lg shadow-amber-100/40 backdrop-blur">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800">
                How to spin multiple studies
              </h3>
              <ul className="list-disc space-y-3 pl-5 text-sm text-slate-600">
                <li>Pick one of the suggested industries or invent your own niche.</li>
                <li>Paste the prompt, tweak the chosen industry sentence, and hit generate.</li>
                <li>Polish the AI output with your voice, portfolio details, and pricing CTA.</li>
                <li>Reuse for 3–5 studies to build a consistent carousel or website section.</li>
              </ul>
            </div>
            <p className="rounded-2xl bg-gradient-to-r from-rose-100 via-amber-100 to-white p-4 text-sm text-rose-700">
              Tip: Keep your emotional thesis identical across studies so prospects understand the
              signature energy you deliver.
            </p>
          </aside>
        </section>

        <section className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="uppercase tracking-[0.35em] text-xs text-slate-500">
                Live Sample
              </p>
              <h2 className="text-3xl font-semibold text-slate-900">
                Preview the storytelling cadence before you brief ChatGPT.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="caseStudy" className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Choose mood
              </label>
              <select
                id="caseStudy"
                value={activeCaseStudy.id}
                onChange={(event) => setSelectedId(event.target.value)}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm focus:border-rose-400 focus:outline-none focus:ring focus:ring-rose-200/60"
              >
                {CASE_STUDIES.map((study) => (
                  <option value={study.id} key={study.id}>
                    {study.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <article className="space-y-9 rounded-3xl border border-slate-200 bg-white/80 p-10 shadow-xl shadow-slate-200/60 backdrop-blur">
            <header className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-rose-400">
                Fictional Client Narrative
              </p>
              <h3 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
                {activeCaseStudy.headline}
              </h3>
            </header>

            <CaseStudySection title="1 · Client Background" bullets={activeCaseStudy.clientBackground} />
            <CaseStudySection title="2 · Challenge" bullets={activeCaseStudy.challenge} />
            <CaseStudySection title="3 · Creative Process" bullets={activeCaseStudy.process} />
            <CaseStudySection title="4 · Solution / Outcome" bullets={activeCaseStudy.solution} />
            <CaseStudySection title="5 · Result / Impact" bullets={activeCaseStudy.impact} />
            <CaseStudySection title="6 · Visual Presentation Ideas" bullets={activeCaseStudy.visuals} />
            <CaseStudySection title="7 · Key Learnings / Artistic Message" bullets={activeCaseStudy.learnings} />

            <footer className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-[1px]">
              <div className="h-full w-full rounded-[calc(1rem-1px)] bg-slate-950/90 p-6 text-sm text-slate-200">
                Every brand begins with a feeling. Hold onto it. Design around it. Let it breathe.
              </div>
            </footer>
          </article>
        </section>
      </main>
    </div>
  );
}

type CaseStudySectionProps = {
  title: string;
  bullets: string[];
};

function CaseStudySection({ title, bullets }: CaseStudySectionProps) {
  return (
    <section className="space-y-3">
      <h4 className="text-lg font-semibold text-slate-800">{title}</h4>
      <ul className="space-y-2 text-sm leading-relaxed text-slate-600">
        {bullets.map((bullet, index) => (
          <li key={index} className="relative pl-5">
            <span className="absolute left-0 top-[0.4rem] h-2 w-2 rounded-full bg-rose-400" />
            {bullet}
          </li>
        ))}
      </ul>
    </section>
  );
}
