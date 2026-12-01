import { Field, RadioGroup, SectionHeading, SelectField } from '../FormFields.jsx'

const indianStates = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry']

export default function PersonalDetailsStep({ form, field, update, error }) {
  return (
    <section>
      <SectionHeading eyebrow="Step 1 · About you" title="Personal details" copy="Tell us a little about yourself. Fields marked with an asterisk are required." />

      <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 sm:gap-y-4 lg:grid-cols-4">
        <div>
          <Field label="First name" {...field('firstName')} placeholder="Muskan" required />
          {error('firstName')}
        </div>
        <div>
          <Field label="Last name" {...field('lastName')} placeholder="Kumari" required />
          {error('lastName')}
        </div>
        <div>
          <Field label="Date of birth" {...field('dob')} type="date" required />
          {error('dob')}
        </div>
        <div>
          <SelectField label="Gender" {...field('gender')} required options={['Female', 'Male', 'Non-binary', 'Prefer not to say']} />
          {error('gender')}
        </div>
        <div>
          <SelectField label="Nationality" {...field('nationality')} required options={['India', 'Other']} />
          {error('nationality')}
        </div>
        <div>
          <Field label="Email address" {...field('email')} type="email" placeholder="you@example.com" required />
          {error('email')}
        </div>
        <div>
          <Field label="Mobile number" {...field('phone')} type="tel" inputMode="numeric" maxLength={10} placeholder="9876543210" required />
          {error('phone')}
        </div>
        <div>
          <Field label="Alternate phone" {...field('alternatePhone')} type="tel" inputMode="numeric" maxLength={10} placeholder="Optional" />
        </div>
        <div>
          <SelectField label="Category" {...field('category')} options={['General', 'OBC-NCL', 'SC', 'ST', 'EWS', 'Other']} />
        </div>
        {form.category && form.category !== 'General' && (
          <div>
            <Field label="Category certificate" name="categoryCertificate" onChange={update} type="file" accept=".pdf,.jpg,.jpeg,.png" hint="PDF, JPG or PNG · up to 10 MB" />
            {error('categoryCertificate')}
          </div>
        )}

        <div className="sm:col-span-2 lg:col-span-3">
          <div>
            <Field label="Home address" {...field('address')} placeholder="House / street, area" required />
            {error('address')}
          </div>
        </div>
        <div>
          <Field label="City" {...field('city')} required />
          {error('city')}
        </div>
        <div>
          <SelectField label="State / UT" {...field('state')} required options={indianStates} />
          {error('state')}
        </div>
        <div>
          <Field label="PIN code" {...field('pin')} inputMode="numeric" maxLength={6} required />
          {error('pin')}
        </div>

        <div className="sm:col-span-2">
          <RadioGroup label="Person with disability?" name="disability" value={form.disability} onChange={update} options={['No', 'Yes']} />
        </div>
        {form.disability === 'Yes' && (
          <div className="sm:col-span-2">
            <Field label="Disability certificate" name="disabilityCertificate" onChange={update} type="file" accept=".pdf,.jpg,.jpeg,.png" hint="PDF, JPG or PNG · up to 10 MB" />
            {error('disabilityCertificate')}
          </div>
        )}
        <div className="sm:col-span-2">
          <Field label="Your photograph" name="photo" onChange={update} type="file" accept="image/png,image/jpeg" required hint={form.photo ? `Selected: ${form.photo}` : 'Upload your own recent photo · JPG or PNG, up to 2 MB'} />
          {error('photo')}
        </div>
      </div>
    </section>
  )
}
