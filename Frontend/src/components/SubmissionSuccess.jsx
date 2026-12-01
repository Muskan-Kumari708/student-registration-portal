import { CheckCircle2 } from 'lucide-react'

export default function SubmissionSuccess({ applicantName, applicationNumber, onRestart }) {
  return (
    <main className="min-h-screen bg-ink px-3 py-6 text-slate-100 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-panel p-5 text-center shadow-panel min-[400px]:p-7 sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
          <CheckCircle2 size={34} />
        </div>
        <p className="mt-7 text-xs font-semibold uppercase tracking-[.18em] text-emerald-300">Application received</p>
        <h1 className="mt-3 break-words text-2xl font-semibold text-white sm:text-3xl">Thank you, {applicantName}.</h1>
        <p className="mx-auto mt-3 max-w-lg leading-7 text-muted">
          Your application and uploaded files have been received by the admissions API.
        </p>
        <div className="mt-8 rounded-2xl border border-line bg-[#101722] p-5 text-left">
          <p className="text-sm text-muted">Demo reference</p>
          <p className="mt-1 break-all font-mono text-lg text-accent">{applicationNumber}</p>
          <p className="mt-4 text-sm leading-6 text-slate-400">No payment was collected. Your application was sent to the admissions API.</p>
        </div>
        <button onClick={onRestart} className="mt-8 rounded-xl bg-accent px-5 py-3 font-semibold text-[#101722] transition hover:bg-blue-300">
          Start another application
        </button>
      </div>
    </main>
  )
}
