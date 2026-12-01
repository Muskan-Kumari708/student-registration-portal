import { GraduationCap, LockKeyhole } from 'lucide-react'

export default function FormHeader() {
  return (
    <header className="border-b border-line px-4 py-6 sm:px-9 sm:py-9 lg:px-11">
      <div className="flex min-w-0 items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-[10px] font-medium text-accent sm:mb-5 sm:text-xs">
            <GraduationCap size={14} /> BIHAR ENGINEERING UNIVERSITY
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white min-[400px]:text-3xl sm:text-4xl lg:text-[2.65rem]">College Admissions Form</h1>
          <p className="mt-2 text-sm text-muted sm:text-base">Admission session 2024–2028.</p>
        </div>
        <div className="hidden items-center gap-2 rounded-xl border border-line bg-[#101722] px-3 py-2 text-xs text-slate-400 md:flex">
          <LockKeyhole size={14} className="text-emerald-300" /> Secure application
        </div>
      </div>
    </header>
  )
}
