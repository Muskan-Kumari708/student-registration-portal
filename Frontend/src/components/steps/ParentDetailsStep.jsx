import { CircleHelp } from 'lucide-react'
import { Field, inputClass, SectionHeading, SelectField } from '../FormFields.jsx'

const occupationOptions = [
  'Government service',
  'Private job',
  'Business',
  'Farming',
  'Self-employed',
  'Homemaker',
  'Retired',
  'Not employed',
  'Other',
]

function ParentCard({ title, nameField, phoneField, occupationField, field, error }) {
  const occupation = field(occupationField).value
  const customOccupationField = `${occupationField}Other`
  const availableOccupations = nameField === 'motherName'
    ? [...occupationOptions, 'Housewife']
    : occupationOptions

  return (
    <section className="rounded-2xl border border-line bg-[#101722]/60 p-4">
      <h3 className="mb-3 font-semibold text-white">{title}</h3>
      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Full name" {...field(nameField)} placeholder="Parent or guardian name" required error={error(nameField)} />
        <Field label="Mobile number" {...field(phoneField)} type="tel" inputMode="numeric" maxLength={10} placeholder="9876543210" required error={error(phoneField)} />
        <SelectField label="Occupation" {...field(occupationField)} options={availableOccupations} />
        {occupation === 'Other' && <Field label="Specify occupation" {...field(customOccupationField)} placeholder="Enter occupation" />}
      </div>
    </section>
  )
}

export default function ParentDetailsStep({ field, error }) {
  return (
    <section>
      <SectionHeading eyebrow="Step 2 · Your family" title="Parent / guardian details" copy="Add contact details for your parents or legal guardian." />
      <div className="space-y-4">
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <ParentCard title="Father / Parent 1" nameField="fatherName" phoneField="fatherPhone" occupationField="fatherOccupation" field={field} error={error} />
          <ParentCard title="Mother / Parent 2" nameField="motherName" phoneField="motherPhone" occupationField="motherOccupation" field={field} error={error} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Annual family income" {...field('familyIncome')} hint="Optional · for scholarship eligibility">
            <span className="relative block"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₹</span><input className={`${inputClass} pl-9`} name="familyIncome" value={field('familyIncome').value} onChange={field('familyIncome').onChange} type="number" min="0" placeholder="e.g. 500000" /></span>
          </Field>
          <div className="flex items-start gap-3 rounded-xl border border-line bg-[#101722] p-4 text-sm leading-6 text-slate-400"><CircleHelp size={18} className="mt-0.5 shrink-0 text-accent" />If a parent is unavailable, provide a legal guardian’s details.</div>
        </div>
        <details className="rounded-xl border border-line bg-[#101722]/60 p-4">
          <summary className="cursor-pointer text-sm font-medium text-slate-200">Add a separate legal guardian (optional)</summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2"><Field label="Guardian name" {...field('guardianName')} /><Field label="Guardian phone" {...field('guardianPhone')} type="tel" inputMode="numeric" maxLength={10} /></div>
        </details>
      </div>
    </section>
  )
}
