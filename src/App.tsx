import { useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Headphones, Image as ImageIcon, Radio } from 'lucide-react';
import {
  AUDIOBOOK_PARTS,
  EPISODES,
  MARKETING_COVER_IMAGE,
  TOTAL_BOOK_WORDS,
} from './data/bookData';

type TabMode = 'overview' | 'reader' | 'audiobooks';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabMode>('overview');
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<number>(1);

  const activeEpisode = useMemo(
    () => EPISODES.find((e) => e.id === selectedEpisodeId) ?? EPISODES[0],
    [selectedEpisodeId]
  );

  const paragraphs = useMemo(
    () => activeEpisode.content.split(/\n{2,}/).filter((p) => p.trim().length > 0),
    [activeEpisode]
  );

  return (
    <div className="min-h-screen bg-[#0c101b] text-[#f4efe6] font-sans selection:bg-amber-400/30">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0c101b]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30">
              <Radio className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-semibold tracking-wide text-[#faf6ef]">
                The Last of You
              </h1>
              <p className="text-xs text-slate-400">
                Expanded Edition · Walusimbi Leon · {TOTAL_BOOK_WORDS.toLocaleString()} words
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === 'overview'
                  ? 'bg-amber-400/15 text-amber-200 ring-1 ring-amber-400/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <ImageIcon className="h-4 w-4" />
              Edition &amp; Cover
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reader')}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === 'reader'
                  ? 'bg-amber-400/15 text-amber-200 ring-1 ring-amber-400/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Manuscript Reader
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('audiobooks')}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === 'audiobooks'
                  ? 'bg-amber-400/15 text-amber-200 ring-1 ring-amber-400/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Headphones className="h-4 w-4" />
              YouTube Audiobooks
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {activeTab === 'overview' && (
          <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:items-start">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121827] shadow-2xl">
              <img
                src={MARKETING_COVER_IMAGE}
                alt="The Last of You Marketing Cover by Walusimbi Leon"
                referrerPolicy="no-referrer"
                className="w-full object-cover"
              />
            </div>

            <div className="space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300/90">
                  Expanded Edition · Complete Manuscript
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#faf6ef]">
                  The Last of You
                </h2>
                <p className="mt-2 text-base text-slate-300">
                  By <span className="font-medium text-amber-200">Walusimbi Leon</span>
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">
                  Set between a 1:00 a.m. college radio booth in Atlanta and the live oaks of Oglethorpe
                  Avenue in Savannah, this expanded edition enriches all thirteen episodes of Season One
                  and introduces Season Two across seventeen chapters totaling{' '}
                  <span className="font-semibold text-white">{TOTAL_BOOK_WORDS.toLocaleString()} words</span>.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {AUDIOBOOK_PARTS.map((part) => (
                  <button
                    key={part.partNumber}
                    type="button"
                    onClick={() => {
                      setSelectedEpisodeId(part.episodeIds[0]);
                      setActiveTab('reader');
                    }}
                    className="group rounded-xl border border-white/10 bg-white/[0.03] p-5 text-left transition hover:border-amber-400/40 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                        Part {part.partNumber}
                      </span>
                      <span className="text-xs text-slate-400">
                        {part.wordCount.toLocaleString()} words
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-lg font-medium text-white group-hover:text-amber-200">
                      {part.partLabel}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Episodes {part.episodeIds[0]}–{part.episodeIds[part.episodeIds.length - 1]}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reader' && (
          <div className="grid gap-8 lg:grid-cols-[290px_1fr]">
            <aside className="rounded-xl border border-white/10 bg-[#121827] p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
              <h2 className="px-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                Episodes (1–17)
              </h2>
              <div className="mt-3 space-y-1">
                {EPISODES.map((ep) => (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => setSelectedEpisodeId(ep.id)}
                    className={`w-full rounded-lg px-3 py-2.5 text-left transition ${
                      ep.id === activeEpisode.id
                        ? 'bg-amber-400/15 text-amber-100 ring-1 ring-amber-400/40'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>{ep.seasonLabel}</span>
                      <span>{ep.wordCount.toLocaleString()}w</span>
                    </div>
                    <div className="mt-0.5 font-serif text-sm font-medium">{ep.title}</div>
                  </button>
                ))}
              </div>
            </aside>

            <article className="rounded-xl border border-white/10 bg-[#121827] px-6 py-8 sm:px-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                    {activeEpisode.partTitle} · {activeEpisode.seasonLabel}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-[#faf6ef]">
                    {activeEpisode.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeEpisode.id === 1}
                    onClick={() => setSelectedEpisodeId((id) => Math.max(1, id - 1))}
                    className="rounded-lg border border-white/10 p-2 text-slate-300 transition hover:bg-white/5 disabled:opacity-30"
                    aria-label="Previous episode"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={activeEpisode.id === EPISODES.length}
                    onClick={() => setSelectedEpisodeId((id) => Math.min(EPISODES.length, id + 1))}
                    className="rounded-lg border border-white/10 p-2 text-slate-300 transition hover:bg-white/5 disabled:opacity-30"
                    aria-label="Next episode"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-8 space-y-5 font-serif text-[17px] leading-[1.8] text-[#e7e1d6]">
                {paragraphs.map((para, idx) => {
                  const trimmed = para.trim();
                  if (trimmed === '---') {
                    return <hr key={idx} className="my-8 border-white/10" />;
                  }
                  if (/^(NAOMI|CLAIRE|CHIDI|WHIT|YEWANDE|EMEKA)$/.test(trimmed)) {
                    return (
                      <h3
                        key={idx}
                        className="pt-4 font-sans text-xs font-bold tracking-[0.25em] text-amber-300"
                      >
                        {trimmed}
                      </h3>
                    );
                  }
                  return <p key={idx}>{trimmed}</p>;
                })}
              </div>
            </article>
          </div>
        )}

        {activeTab === 'audiobooks' && (
          <div className="space-y-8">
            <div className="rounded-xl border border-white/10 bg-[#121827] p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#faf6ef]">
                YouTube Audiobook Production Parts
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Narrated with Kokoro TTS (<span className="font-mono text-amber-300">af_bella</span>),
                playback speed <span className="font-mono text-amber-300">0.85</span>, MP3/AAC bitrate{' '}
                <span className="font-mono text-amber-300">128k</span>, and synchronized word-level text
                overlays via GitHub Actions.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {AUDIOBOOK_PARTS.map((part) => (
                <div
                  key={part.partNumber}
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#121827]"
                >
                  <img
                    src={part.coverImage}
                    alt={part.title}
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg font-medium text-white">{part.title}</h3>
                      <span className="text-xs font-medium text-amber-300">
                        {part.wordCount.toLocaleString()} words
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{part.partLabel}</p>
                    <p className="mt-2 font-mono text-[11px] text-slate-400">{part.scriptPath}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
