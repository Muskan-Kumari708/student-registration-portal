import { createContext, useContext } from 'react'
import { ChevronDown } from 'lucide-react'

export const inputClass = 'mt-2 w-full min-w-0 rounded-xl border border-line bg-[#101722] px-3 py-2.5 text-base text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-accent focus:ring-2 focus:ring-accent/15 sm:px-4 sm:text-[15px]'
export const labelClass = 'block text-sm font-medium text-slate-200'
const FieldOrderContext = createContext(null)

export function FieldOrderProvider({ onFieldFocus, children }) {
  return <FieldOrderContext.Provider value={onFieldFocus}>{children}</FieldOrderContext.Provider>
}

function useFieldFocusHandler(name, customOnFocus) {
  const checkFieldOrder = useContext(FieldOrderContext)

  return (event) => {
    const isBlocked = checkFieldOrder?.(event, name)
    if (!isBlocked) customOnFocus?.(event)
  }
}

export function Field({ label, name, value, onChange, required = false, type = 'text', placeholder = '', children, hint, error, onFocus, ...props }) {
  const handleFocus = useFieldFocusHandler(name, onFocus)

  return (
    <label className={labelClass}>
      {label}{required && <span className="ml-1 text-rose-400">*</span>}
      {children || <input className={inputClass} name={name} value={type === 'file' ? undefined : value ?? ''} onChange={onChange} onFocus={handleFocus} type={type} placeholder={placeholder} required={required} {...props} />}
      {hint && <span className="mt-1.5 block text-xs font-normal text-slate-500">{hint}</span>}
      {error}
    </label>
  )
}

export function SelectField({ label, name, value, onChange, required = false, options, error }) {
  const handleFocus = useFieldFocusHandler(name)

  return (
    <label className={labelClass}>
      {label}{required && <span className="ml-1 text-rose-400">*</span>}
      <span className="relative block">
        <select className={`${inputClass} appearance-none pr-10`} name={name} value={value ?? ''} onChange={onChange} onFocus={handleFocus} required={required}>
          <option value="">Select {label.toLowerCase()}</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
        <ChevronDown size={17} className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-slate-400" />
      </span>
      {error}
    </label>
  )
}

export function RadioGroup({ label, name, value, onChange, options }) {
  const handleFocus = useFieldFocusHandler(name)

  return (
    <fieldset>
      <legend className={labelClass}>{label}<span className="ml-1 text-rose-400">*</span></legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition sm:px-4 sm:py-3 ${value === option ? 'border-accent bg-accent/10 text-white' : 'border-line bg-[#101722] text-slate-300 hover:border-slate-500'}`}>
            <input type="radio" name={name} value={option} checked={value === option} onChange={onChange} onFocus={handleFocus} className="accent-blue-400" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="mb-4">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
    </div>
  )
}
