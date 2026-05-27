import { useEffect, useMemo, useState } from 'react';
import { Briefcase, DollarSign, MapPin, Plus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { CreateNewRequestAPI, GetOwnerJobsAPI } from '../../redux/services/ownerService';

const initialJobForm = {
  title: '',
  work_type: 'Home Repair',
  skills_required: 'Plumber',
  people_needed: '1',
  location: '',
  budget: '',
  additional_notes: '',
};

export default function RaiseRequest({ showAlert }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const jobs = useSelector((state) => state.owner.jobs);
  const [jobForm, setJobForm] = useState(initialJobForm);

  useEffect(() => {
    if (user?.id) {
      dispatch(GetOwnerJobsAPI(user.id));
    }
  }, [dispatch, user?.id]);

  const stats = useMemo(() => ({
    total: jobs.length,
    open: jobs.filter((job) => job.status === 'open').length,
    progress: jobs.filter((job) => ['assigned', 'in_progress', 'completed'].includes(job.status)).length,
  }), [jobs]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!jobForm.title || !jobForm.location || !jobForm.budget) {
      showAlert('error', 'Please fill in all required job details.');
      return;
    }

    const result = await dispatch(CreateNewRequestAPI({
      owner_id: user.id,
      title: jobForm.title,
      work_type: jobForm.work_type,
      skills_required: jobForm.skills_required,
      people_needed: Number.parseInt(jobForm.people_needed, 10) || 1,
      location: jobForm.location,
      budget: Number.parseInt(jobForm.budget, 10) || 0,
      additional_notes: jobForm.additional_notes,
    }));

    if (CreateNewRequestAPI.fulfilled.match(result)) {
      showAlert('success', 'Job posted successfully! Workers with matching skills have been alerted.');
      setJobForm(initialJobForm);
      dispatch(GetOwnerJobsAPI(user.id));
    } else {
      showAlert('error', result.payload || 'Job posting failed.');
    }
  };

  return (
    <>
      <div className="owner-request-grid">
        <section className="glass-panel">
          <h3>Owner Request Desk</h3>
          <p className="muted-copy">Create a clear work request, then monitor it from the Requests Raised page.</p>
          <div className="stat-list">
            <StatRow label="Total Raised" value={stats.total} />
            <StatRow label="Open" value={stats.open} />
            <StatRow label="In Progress" value={stats.progress} />
          </div>
        </section>

        <section className="glass-panel">
          <h3 className="section-title"><Plus size={20} /> Post a Work Requirement</h3>
          <form onSubmit={handleSubmit}>
            <Field label="Requirement Title" value={jobForm.title} onChange={(value) => setJobForm({ ...jobForm, title: value })} placeholder="e.g. Urgent repair of kitchen sink pipe" />
            <Select label="Category" value={jobForm.work_type} onChange={(value) => setJobForm({ ...jobForm, work_type: value })} options={['Home Repair', 'Electrical Project', 'Renovation', 'Commercial Cleaning', 'Culinary Work']} />
            <Select label="Skills Required" value={jobForm.skills_required} onChange={(value) => setJobForm({ ...jobForm, skills_required: value })} options={['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cook', 'Cleaning']} />

            <div className="form-group">
              <label className="form-label">Work Location</label>
              <div className="input-wrapper">
                <MapPin className="input-icon" />
                <input className="form-input" value={jobForm.location} onChange={(event) => setJobForm({ ...jobForm, location: event.target.value })} placeholder="Address/City of work" />
              </div>
            </div>

            <div className="two-columns">
              <Field type="number" label="People Needed" value={jobForm.people_needed} onChange={(value) => setJobForm({ ...jobForm, people_needed: value })} />
              <div className="form-group">
                <label className="form-label">Pay Budget (₹)</label>
                <div className="input-wrapper">
                  <DollarSign className="input-icon" />
                  <input className="form-input" type="number" value={jobForm.budget} onChange={(event) => setJobForm({ ...jobForm, budget: event.target.value })} placeholder="Amount in Rupees" />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Work Details & Special Instructions</label>
              <textarea className="form-textarea" value={jobForm.additional_notes} onChange={(event) => setJobForm({ ...jobForm, additional_notes: event.target.value })} placeholder="Provide details about the job..." />
            </div>

            <button type="submit" className="btn btn-owner full-button">
              <Briefcase size={18} /> Post & Match Workers
            </button>
          </form>
        </section>
      </div>
    </>
  );
}

function StatRow({ label, value }) {
  return <div className="stat-row"><span>{label}</span><strong>{value}</strong></div>;
}

function Field({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input className="form-input no-icon" type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder || label} />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <select className="form-select no-icon" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}
