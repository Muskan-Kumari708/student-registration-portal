import { Check } from 'lucide-react'

export default function StepNavigation({ steps, currentStep, onStepChange }) {
  return (
    <nav aria-label="Application steps" className="border-b border-line px-3 py-3 sm:px-8 sm:py-4 lg:px-11">
      <div className="md:hidden" aria-live="polite">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-accent">Step {currentStep + 1} of {steps.length}</span>
          <span className="truncate text-sm font-medium text-slate-200">{steps[currentStep].title}</span>
        </div>
        <div className="mt-3 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }} aria-hidden="true">
          {steps.map((step, index) => <span key={step.title} className={`h-1.5 rounded-full ${index <= currentStep ? 'bg-accent' : 'bg-line'}`} />)}
        </div>
      </div>
      <ol className="hidden gap-2 md:flex">
        {steps.map((item, index) => {
          const Icon = item.icon
          const active = index === currentStep
          const done = index < currentStep

          return (
          <li key={item.title} className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => onStepChange(index)}
                disabled={index > currentStep}
                aria-current={active ? 'step' : undefined}
                aria-label={`Step ${index + 1}: ${item.title}${done ? ', completed' : active ? ', current step' : ''}`}
                className={`flex min-h-11 w-full min-w-0 items-center gap-2 rounded-xl px-2 py-2.5 text-left transition lg:gap-2.5 lg:px-3 xl:px-4 ${active ? 'bg-accent/10 text-accent' : done ? 'text-emerald-300 hover:bg-white/5' : 'text-slate-500'} disabled:cursor-default`}
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${active ? 'border-accent bg-accent text-[#101722]' : done ? 'border-emerald-400/50 bg-emerald-400/10' : 'border-line'}`}>
                  {done ? <Check size={15} /> : <Icon size={15} />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-[.14em] opacity-70">Step {index + 1}</span>
                  <span className="mt-0.5 block break-words text-xs font-semibold lg:text-sm">{item.title}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="mt-3 hidden h-1 overflow-hidden rounded-full bg-[#0d141e] md:block">
        <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }} />
      </div>
    </nav>
  )
}
