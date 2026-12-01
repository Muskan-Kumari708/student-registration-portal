import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react'

export default function FormActions({ step, onBack, onNext, returnToReview, onSaveChanges, submitting }) {
  const isLastStep = step === 4
  const primaryLabel = returnToReview ? 'Save changes' : 'Continue'
  const handlePrimaryAction = returnToReview ? onSaveChanges : onNext

  return (
    <footer className="flex flex-col-reverse gap-3 border-t border-line bg-[#111925]/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-5 lg:px-11">
      <div className="text-xs text-slate-500">
        {isLastStep ? <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-emerald-300" />Review your application before submitting</span> : <><span className="text-rose-400">*</span> Required fields · Your progress stays on this page</>}
      </div>
      <div className="flex w-full gap-2 sm:w-auto sm:gap-3">
        {step > 0 && <button type="button" onClick={onBack} className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border border-line px-2 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-white/5 min-[360px]:gap-2 min-[360px]:px-3 sm:flex-none sm:px-5"><ArrowLeft size={16} />Back</button>}
        <button type={isLastStep ? 'submit' : 'button'} onClick={isLastStep ? undefined : handlePrimaryAction} disabled={submitting} className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl bg-accent px-2 py-3 text-sm font-semibold text-[#101722] transition hover:bg-blue-300 disabled:cursor-wait disabled:opacity-60 min-[360px]:gap-2 min-[360px]:px-3 sm:flex-none sm:px-6">
          {isLastStep ? <><Check size={17} />{submitting ? 'Submitting…' : 'Submit application'}</> : returnToReview ? <><Check size={17} />{primaryLabel}</> : <>{primaryLabel}<ArrowRight size={16} /></>}
        </button>
      </div>
    </footer>
  )
}
