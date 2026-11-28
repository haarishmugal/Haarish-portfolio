export default function SectionMark({ index, label }) {
  return (
    <div className="mb-6 flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.32em] text-blue">
      <span className="inline-flex h-2 w-2 rounded-full bg-violet shadow-[0_0_10px_#8b5cf6]" aria-hidden="true" />
      <span className="font-mono text-cyan">{index}</span>
      <span className="h-px w-10 bg-gradient-to-r from-blue/60 to-transparent" aria-hidden="true" />
      <span className="text-mute">{label}</span>
    </div>
  )
}
