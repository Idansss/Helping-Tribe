export function BlurBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 -top-32 h-[31.25rem] w-[31.25rem] rounded-full bg-teal-400/15 blur-[7.5rem]" />
      <div className="absolute -right-24 top-1/3 h-[25rem] w-[25rem] rounded-full bg-emerald-400/10 blur-[6.25rem]" />
      <div className="absolute bottom-0 left-1/4 h-[21.875rem] w-[21.875rem] rounded-full bg-teal-300/10 blur-[6.25rem]" />
    </div>
  )
}

