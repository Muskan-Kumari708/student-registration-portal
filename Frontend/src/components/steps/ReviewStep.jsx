import { WalletCards } from 'lucide-react'
import { SectionHeading } from '../FormFields.jsx'

export default function ReviewStep({ form, applicantName, onEdit, update, error, submitError }) {
  const sections = [
    { title: 'Personal details', step: 0, rows: [['Full name', applicantName], ['Date of birth', form.dob], ['Gender', form.gender], ['Email', form.email], ['Phone', form.phone], ['Address', [form.address, form.city, form.state, form.pin].filter(Boolean).join(', ')]] },
    { title: 'Parent details', step: 1, rows: [['Father / Parent 1', form.fatherName], ['Parent 1 phone', form.fatherPhone], ['Mother / Parent 2', form.motherName], ['Parent 2 phone', form.motherPhone]] },
    { title: 'Education & course', step: 2, rows: [['Programme', [form.course, form.specialization === 'Other' ? form.specializationOther : form.specialization].filter(Boolean).join(' · ')], ['University', form.university === 'Other university' ? form.otherUniversity : form.university], ['Preferred college', form.preferredCollege === 'Other / private affiliated college' ? form.otherCollegeName : form.preferredCollege], ['Qualification', form.qualification], ['Institution', form.institution], ['Board / university', form.board], ['Passing year', form.passingYear], ['Marks', form.percentage]] },
    { title: 'Other details', step: 3, rows: [['Hostel', form.hostel], ['Scholarship', form.scholarship], ['Category', form.category || 'Not specified']] },
  ]

  return (
    <section>
      <SectionHeading eyebrow="Step 5 · Final check" title="Review & submit" copy="Check the information below. You can go back to any step to make changes." />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {sections.map(({ title, step, rows }) => (
          <section key={title} className="rounded-2xl border border-line bg-[#101722]/60 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3"><h3 className="font-semibold text-white">{title}</h3><button type="button" onClick={() => onEdit(step)} className="text-sm font-medium text-accent hover:text-white">Edit</button></div>
            <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">{rows.map(([label, value]) => <div key={label}><dt className="text-xs text-slate-500">{label}</dt><dd className="mt-1 break-words text-sm text-slate-200">{value || '—'}</dd></div>)}</dl>
          </section>
        ))}
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-[#101722]/60 p-4 sm:p-5 lg:col-span-2">
          <input type="checkbox" name="declaration" checked={form.declaration} onChange={update} className="mt-1 h-4 w-4 accent-blue-400" />
          <span className="text-sm leading-6 text-slate-300">I confirm that the information provided is complete and accurate to the best of my knowledge. I understand that the college may verify these details.<span className="ml-1 text-rose-400">*</span>{error('declaration')}</span>
        </label>
        {submitError && <p role="alert" className="text-sm text-rose-300 lg:col-span-2">{submitError}</p>}
        <p className="flex items-center gap-2 text-xs leading-5 text-slate-500 lg:col-span-2"><WalletCards size={15} />No payment is collected in this application form.</p>
      </div>
    </section>
  )
}
