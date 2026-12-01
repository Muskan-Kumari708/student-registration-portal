import { Field, RadioGroup, SectionHeading, SelectField } from '../FormFields.jsx'

const branchesByCourse = {
  'B.Tech.': ['Computer Science and Engineering', 'Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Electronics and Communication Engineering', 'Information Technology', 'Chemical Engineering', 'Artificial Intelligence and Machine Learning', 'Data Science', 'Other'],
  'B.E.': ['Computer Science and Engineering', 'Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Electronics and Communication Engineering', 'Information Technology', 'Other'],
  'M.Tech.': ['Computer Science and Engineering', 'Structural Engineering', 'Thermal Engineering', 'Power Systems', 'VLSI Design', 'Other'],
  Diploma: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Computer Science and Engineering', 'Electronics Engineering', 'Other'],
}

const generalBranches = [...new Set(Object.values(branchesByCourse).flat())]

const biharEngineeringColleges = [
  'Government Engineering College, Munger',
  'Government Engineering College, Lakhisarai',
  'Government Engineering College, Bhojpur',
  'Government Engineering College, Buxar',
  'Government Engineering College, Kishanganj',
  'Government Engineering College, Kaimur',
  'Government Engineering College, Siwan',
  'Government Engineering College, Gopalganj',
  'Government Engineering College, Arwal',
  'Government Engineering College, Jehanabad',
  'Government Engineering College, Aurangabad',
  'Government Engineering College, Khagaria',
  'Shri Phanishwar Nath Renu Engineering College, Araria',
  'Government Engineering College, Sheikhpura',
  'Government Engineering College, Nawada',
  'Government Engineering College, Sheohar',
  'Government Engineering College, Madhubani',
  'Government Engineering College, West Champaran, Bettiah',
  'Government Engineering College, Samastipur',
  'Government Engineering College, Banka',
  'Government Engineering College, Jamui',
  'Government Engineering College, Vaishali',
  'Purnea College of Engineering, Purnea',
  'Saharsa College of Engineering, Saharsa',
  'Supaul College of Engineering, Supaul',
  'Bakhtiyarpur College of Engineering, Bakhtiyarpur',
  'Sershah Engineering College, Sasaram',
  'Katihar Engineering College, Katihar',
  'Rashtrakavi Ramdhari Singh Dinkar College of Engineering, Begusarai',
  'B. P. Mandal College of Engineering, Madhepura',
  'Bhagalpur College of Engineering, Bhagalpur',
  'Lok Nayak Jai Prakash Institute of Technology, Chapra',
  'Darbhanga College of Engineering, Darbhanga',
  'Sitamarhi Institute of Technology, Sitamarhi',
  'Nalanda College of Engineering, Chandi',
  'Motihari College of Engineering, Motihari',
  'Gaya College of Engineering, Gaya',
  'Muzaffarpur Institute of Technology, Muzaffarpur',
]

export default function EducationStep({ form, field, update, error }) {
  return (
    <section>
      <SectionHeading eyebrow="Step 3 · Your academic record" title="Education & course choice" copy="Share your latest qualification and the programme you want to join." />
      <div className="space-y-4">
        <div className="grid items-start gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-[#101722]/60 p-4">
          <h3 className="mb-4 font-semibold text-white">Programme selection</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField label="Course / programme" {...field('course')} required options={['B.Tech.', 'B.E.', 'M.Tech.', 'Diploma', 'Other']} error={error('course')} />
            <SelectField label="Specialization / branch" {...field('specialization')} options={branchesByCourse[form.course] || generalBranches} />
            {form.specialization === 'Other' && <Field label="Specify specialization" {...field('specializationOther')} placeholder="Enter your branch / specialization" />}
            <SelectField label="University" {...field('university')} options={['Bihar Engineering University, Patna (BEU)', 'Other university']} />
            {form.university === 'Other university' && <Field label="Enter university name" {...field('otherUniversity')} placeholder="University name" />}
            <SelectField label="Preferred college" {...field('preferredCollege')} options={[...biharEngineeringColleges, 'Other / private affiliated college']} />
            {form.preferredCollege === 'Other / private affiliated college' && <Field label="Enter college name" {...field('otherCollegeName')} placeholder="College name" />}
            <SelectField label="Admission type" {...field('admissionType')} options={['Regular', 'Lateral entry', 'Transfer']} />
            <Field label="Entrance exam (if applicable)" {...field('entranceExam')} placeholder="e.g. BCECE, JEE Main" />
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">Choose the college where you want to apply. If it is not listed, select the other option and enter its name.</p>
          {form.entranceExam && <div className="mt-5 grid gap-5 sm:grid-cols-2"><Field label="Exam score / rank" {...field('examScore')} placeholder="Score or rank" /><div><Field label="Scorecard" name="examScorecard" onChange={update} type="file" accept=".pdf,.jpg,.jpeg,.png" hint="Optional · PDF, JPG or PNG, up to 10 MB" />{error('examScorecard')}</div></div>}
        </section>
        <section className="rounded-2xl border border-line bg-[#101722]/60 p-4">
          <h3 className="mb-4 font-semibold text-white">Most recent qualification <span className="text-rose-400">*</span></h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField label="Qualification" {...field('qualification')} required options={['Class 12 / Senior Secondary', 'Diploma', 'Bachelor’s degree', 'Master’s degree', 'Other']} error={error('qualification')} />
            <Field label="School / college name" {...field('institution')} required placeholder="Institution name" error={error('institution')} />
            <Field label="Board / university" {...field('board')} required placeholder="e.g. CBSE, State Board" error={error('board')} />
            <Field label="Passing year" {...field('passingYear')} required inputMode="numeric" placeholder="2024" maxLength={4} error={error('passingYear')} />
            <Field label="Percentage / CGPA" {...field('percentage')} placeholder="e.g. 86%" />
            <Field label="Roll number" {...field('rollNumber')} placeholder="As shown on marksheet" />
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2"><div><Field label="Resume / CV" name="resume" onChange={update} type="file" accept=".pdf,.doc,.docx" hint={form.resume ? `Selected: ${form.resume}` : 'Optional · PDF or Word document, up to 10 MB'} />{error('resume')}</div><div><Field label="Latest marksheet" name="marksheet" onChange={update} type="file" accept=".pdf,.jpg,.jpeg,.png" hint="Optional · PDF, JPG or PNG, up to 10 MB" />{error('marksheet')}</div><div><Field label="Transfer / migration certificate" name="transferCertificate" onChange={update} type="file" accept=".pdf,.jpg,.jpeg,.png" hint="Optional · PDF, JPG or PNG, up to 10 MB" />{error('transferCertificate')}</div></div>
        </section>
        </div>
        <div className="grid gap-4 sm:grid-cols-2"><RadioGroup label="Are you applying as a transfer student?" name="transferStudent" value={form.transferStudent || 'No'} onChange={update} options={['No', 'Yes']} />{form.transferStudent === 'Yes' && <Field label="Previous institution" name="previousInstitution" value={form.previousInstitution} onChange={update} placeholder="College / university name" />}</div>
      </div>
    </section>
  )
}
