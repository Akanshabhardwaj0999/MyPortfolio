import { motion } from 'motion/react'
import { MessageCircle, Pause, Send, Share2, SkipBack, SkipForward, Users, Volume2 } from 'lucide-react'
import type { Project } from '../../types'
import { cn } from '../../utils'

/** Animated equaliser bars. */
export function SoundBars({ count = 24, className }: { count?: number; className?: string }) {
  return (
    <div aria-hidden className={cn('flex h-full items-end gap-[3px]', className)}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="w-full origin-bottom rounded-full bg-gradient-to-t from-[#8b5cf6] to-[#22d3ee]"
          style={{
            height: `${40 + ((i * 37) % 60)}%`,
            animation: `eq ${0.8 + ((i * 13) % 9) / 10}s ease-in-out ${(i % 7) * 0.09}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

/** Illustrated mockup of the NEXA music room (original artwork, not a screenshot). */
export function NexaMockup({ compact = false }: { compact?: boolean }) {
  const chat = [
    { me: false, text: 'this one is so good 🎧' },
    { me: true, text: 'right?? adding the next one' },
    { me: false, text: 'queue it up!' },
  ]
  return (
    <div aria-hidden className="relative h-full w-full overflow-hidden bg-[#06050c] p-4 text-white sm:p-6">
      <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-[#8b5cf6]/40 blur-3xl" />
      <div className="absolute -bottom-16 right-0 h-56 w-56 rounded-full bg-[#38bdf8]/25 blur-3xl" />

      <div className="relative flex h-full flex-col">
        {/* room header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-[11px] font-black">N</span>
            <span className="font-display text-sm font-bold tracking-wide">nexa</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px]">
            ROOM <span className="font-semibold text-sky-300">K7QX2M</span>
            <Share2 size={10} className="text-white/60" />
          </div>
        </div>

        <div className={cn('mt-4 grid flex-1 gap-4', compact ? 'grid-cols-1' : 'sm:grid-cols-[1.3fr_1fr]')}>
          {/* now playing */}
          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-sky-400 sm:h-16 sm:w-16">
                <div className="absolute inset-2 rounded-full border-2 border-white/30 [animation:spin-slow_6s_linear_infinite]" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-violet-300">Now playing · in sync</p>
                <p className="truncate font-display text-sm font-bold sm:text-base">Midnight Drive</p>
                <p className="truncate text-xs text-white/60">Shared room</p>
              </div>
            </div>
            <div className="my-4 h-12 sm:h-16">
              <SoundBars count={compact ? 20 : 28} />
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400" initial={{ width: '20%' }} animate={{ width: ['20%', '72%'] }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} />
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[9px] text-white/50">
              <span>1:12</span>
              <span>3:48</span>
            </div>
            <div className="mt-3 flex items-center justify-center gap-5">
              <SkipBack size={16} className="text-white/70" />
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#06050c]">
                <Pause size={16} fill="currentColor" />
              </span>
              <SkipForward size={16} className="text-white/70" />
              <Volume2 size={14} className="text-white/50" />
            </div>
          </div>

          {/* listeners + queue */}
          {!compact && (
            <div className="hidden flex-col gap-3 sm:flex">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <p className="mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/50">
                  <Users size={11} /> Listening together
                </p>
                <div className="flex items-center gap-2">
                  {['Y', 'F'].map((l, i) => (
                    <span key={l} className={cn('relative grid h-8 w-8 place-items-center rounded-full text-xs font-bold', i ? 'bg-sky-500/80' : 'bg-violet-500/80')}>
                      {l}
                      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#06050c] bg-emerald-400" />
                    </span>
                  ))}
                  <span className="text-xs text-white/60">You & friend</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <p className="mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/50">
                  <MessageCircle size={11} /> Room chat
                </p>
                <ul className="flex flex-1 flex-col justify-end gap-1.5">
                  {chat.map((m, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.5 }}
                      className={cn(
                        'max-w-[85%] rounded-2xl px-2.5 py-1.5 text-[11px] leading-snug',
                        m.me ? 'self-end rounded-br-md bg-gradient-to-r from-violet-500 to-fuchsia-500' : 'self-start rounded-bl-md bg-white/10',
                      )}
                    >
                      {m.text}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="flex-1 truncate rounded-full border border-violet-400/40 bg-black/30 px-3 py-1.5 text-[10px] text-white/40">Message…</span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10">
                    <Send size={11} className="text-white/70" />
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/** Illustrated mockup of a Clash5 match in its neo-brutalist style. */
export function Clash5Mockup({ compact = false }: { compact?: boolean }) {
  return (
    <div aria-hidden className="relative h-full w-full overflow-hidden bg-[#F5F1E8] p-4 font-sans text-[#111] sm:p-6">
      <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#111_1px,transparent_1px)] [background-size:14px_14px]" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="rounded-lg border-[3px] border-black bg-[#6C4EFF] px-2.5 py-0.5 text-sm font-black text-white shadow-[3px_3px_0_#000]">CLASH5</span>
          <span className="rounded-lg border-[3px] border-black bg-[#FFCE4A] px-2 py-0.5 text-[10px] font-black shadow-[3px_3px_0_#000]">LEVEL 3 / 5</span>
        </div>

        {/* scoreboard */}
        <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="rounded-xl border-[3px] border-black bg-white p-2 text-center shadow-[4px_4px_0_#000]">
            <p className="text-[9px] font-black uppercase text-[#6C4EFF]">Player 1</p>
            <p className="text-xl font-black">2</p>
          </div>
          <span className="text-lg font-black">VS</span>
          <div className="rounded-xl border-[3px] border-black bg-white p-2 text-center shadow-[4px_4px_0_#000]">
            <p className="text-[9px] font-black uppercase text-[#FF6B6B]">Player 2</p>
            <p className="text-xl font-black">1</p>
          </div>
        </div>

        {/* arena */}
        <div className="relative mt-4 flex-1 overflow-hidden rounded-2xl border-[3px] border-black bg-white shadow-[5px_5px_0_#000]">
          <p className="absolute left-3 top-2 text-[10px] font-black uppercase tracking-wider">🎯 Target Smash · Round 4/5</p>
          <motion.span
            className="absolute grid h-11 w-11 place-items-center rounded-full border-[3px] border-black bg-[#FF6B6B] text-xl shadow-[3px_3px_0_#000]"
            animate={{ left: ['18%', '64%', '40%', '72%', '18%'], top: ['30%', '55%', '22%', '40%', '30%'], scale: [1, 0.9, 1.1, 1, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            🎯
          </motion.span>
          {!compact && (
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
              {[1, 1, 0, 1, 2].map((s, i) => (
                <span key={i} className={cn('h-2.5 w-2.5 rounded-full border-2 border-black', s === 1 ? 'bg-[#5CFF6A]' : s === 0 ? 'bg-[#FF6B6B]' : 'bg-white')} />
              ))}
            </div>
          )}
        </div>

        {!compact && (
          <div className="mt-3 hidden grid-cols-5 gap-1.5 sm:grid">
            {['⚡', '🧠', '🎯', '➗', '⭕'].map((g, i) => (
              <span key={g} className={cn('grid h-8 place-items-center rounded-lg border-[3px] border-black text-sm shadow-[2px_2px_0_#000]', i < 2 ? 'bg-[#5CFF6A]' : i === 2 ? 'bg-[#FFCE4A]' : 'bg-white')}>
                {g}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** Real screenshot when configured, otherwise the illustrated mockup. */
export function ProjectVisual({ project, compact }: { project: Project; compact?: boolean }) {
  const shot = project.screenshots[0]
  if (shot) {
    return <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
  }
  if (project.slug === 'clash5') return <Clash5Mockup compact={compact} />
  return <NexaMockup compact={compact} />
}
