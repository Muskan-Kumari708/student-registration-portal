import { ShieldCheck } from 'lucide-react'
import { Field, RadioGroup, SectionHeading, SelectField } from '../FormFields.jsx'

const languageOptions = ['Hindi', 'English', 'Urdu', 'Bhojpuri', 'Maithili', 'Bengali', 'Nepali', 'Sanskrit', 'Punjabi', 'Tamil', 'Telugu']

export default function OtherDetailsStep({ form, field, update }) {
  const selectedLanguages = (form.languages || '').split(', ').filter(Boolean)

  function toggleLanguage(language) {
    const nextLanguages = selectedLanguages.includes(language)
      ? selectedLanguages.filter((item) => item !== language)
      : [...selectedLanguages, language]
    update({ target: { name: 'languages', value: nextLanguages.join(', ') } })
  }

  return (
    <section>
      <SectionHeading eyebrow="Step 4 · A few more things" title="Other details" copy="These optional details help us understand your needs and eligibility." />
      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <RadioGroup label="Would you like to apply for hostel accommodation?" name="hostel" value={form.hostel} onChange={update} options={['No', 'Yes']} />
          <RadioGroup label="Would you like to be considered for a scholarship?" name="scholarship" value={form.scholarship} onChange={update} options={['No', 'Yes']} />
        </div>
        {form.hostel === 'Yes' && <section className="rounded-xl border border-accent/20 bg-accent/5 p-4"><p className="mb-4 text-sm font-semibold text-accent">Hostel preference</p><div className="grid gap-5 sm:grid-cols-2"><SelectField label="Preferred accommodation" name="hostelType" value={form.hostelType} onChange={update} options={['Any available', 'Single room', 'Shared room']} /><Field label="Accessibility requirements" name="hostelNeeds" value={form.hostelNeeds} onChange={update} placeholder="Optional" /></div></section>}
        {form.scholarship === 'Yes' && <section className="rounded-xl border border-accent/20 bg-accent/5 p-4"><p className="mb-4 text-sm font-semibold text-accent">Scholarship consideration</p><SelectField label="Scholarship category" name="scholarshipType" value={form.scholarshipType} onChange={update} options={['Merit-based', 'Need-based', 'Sports', 'Other / not sure']} /><p className="mt-3 text-xs leading-5 text-slate-400">Supporting documents may be requested separately during verification.</p></section>}
        <div className="grid gap-5 sm:grid-cols-2">
          <fieldset>
            <legend className="text-sm font-medium text-slate-200">Languages known</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {languageOptions.map((language) => (
                <label key={language} className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${selectedLanguages.includes(language) ? 'border-accent bg-accent/10 text-white' : 'border-line bg-[#101722] text-slate-300 hover:border-slate-500'}`}>
                  <input type="checkbox" checked={selectedLanguages.includes(language)} onChange={() => toggleLanguage(language)} className="accent-blue-400" />
                  {language}
                </label>
              ))}
            </div>
          </fieldset>
          <Field label="Awards / extracurricular activities" {...field('achievements')} placeholder="Optional" />
        </div>
        <RadioGroup label="Do you have a gap year in your education?" name="gapYear" value={form.gapYear} onChange={update} options={['No', 'Yes']} />
        {form.gapYear === 'Yes' && <Field label="Briefly explain the gap" {...field('gapReason')} placeholder="A short explanation" />}
        <section className="rounded-2xl border border-line bg-[#101722]/60 p-5"><div className="flex gap-3"><ShieldCheck size={20} className="shrink-0 text-accent" /><div><h3 className="font-semibold text-white">Document checklist</h3><p className="mt-1 text-sm leading-6 text-slate-400">Keep a recent photograph, identity proof, marksheets and applicable category or entrance exam certificates ready.</p></div></div></section>
      </div>
    </section>
  )
}
