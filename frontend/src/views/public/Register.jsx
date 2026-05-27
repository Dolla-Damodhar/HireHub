import { useState } from 'react';
import { ArrowLeft, Briefcase, Building, Eye, EyeOff, Lock, Mail, MapPin, Phone, User, Users } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { RegisterAPI } from '../../redux/services/authService';
import { HireHubLogo, OwnerIllustration, SkylineFooter, WorkerIllustration } from '../../components/Illustrations';

const initialOwner = {
  full_name: '',
  email: '',
  phone_number: '',
  password: '',
  work_type: 'Property Developer',
  location: '',
  people_needed: '1',
  skills_required: 'Plumber',
  additional_notes: '',
};

const initialWorker = {
  full_name: '',
  phone_number: '',
  password: '',
  skills: 'Plumber',
  location: '',
  current_address: '',
  gender: 'Male',
};

export default function Register({ showAlert }) {
  const { role } = useParams();
  const isOwner = role === 'owner';
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loading = useSelector((state) => state.auth.loading);
  const [showPassword, setShowPassword] = useState(false);
  const [ownerForm, setOwnerForm] = useState(initialOwner);
  const [workerForm, setWorkerForm] = useState(initialWorker);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = isOwner
      ? {
          role: 'owner',
          full_name: ownerForm.full_name,
          email: ownerForm.email,
          phone_number: ownerForm.phone_number,
          password: ownerForm.password,
          work_type: ownerForm.work_type,
          location: ownerForm.location,
          people_needed: Number.parseInt(ownerForm.people_needed, 10) || 1,
          skills: ownerForm.skills_required,
          additional_notes: ownerForm.additional_notes,
        }
      : {
          role: 'worker',
          full_name: workerForm.full_name,
          phone_number: workerForm.phone_number,
          password: workerForm.password,
          skills: workerForm.skills,
          location: workerForm.location,
          additional_notes: workerForm.current_address,
          gender: workerForm.gender,
        };

    const result = await dispatch(RegisterAPI(payload));
    if (RegisterAPI.fulfilled.match(result)) {
      showAlert('success', result.payload.message || 'Registration successful.');
      navigate('/login');
      return;
    }

    showAlert('error', result.payload || 'Registration failed.');
  };

  const updateOwner = (key, value) => setOwnerForm((form) => ({ ...form, [key]: value }));
  const updateWorker = (key, value) => setWorkerForm((form) => ({ ...form, [key]: value }));

  return (
    <section className="register-page animate-fade-in">
      <HireHubLogo />
      <div className="register-toolbar">
        <button type="button" onClick={() => navigate('/')} className="back-button inline">
          <ArrowLeft size={18} /> Back
        </button>
        <span>* All fields are required</span>
      </div>

      <div className="register-grid">
        <aside className="register-illustration">
          {isOwner ? <OwnerIllustration width={220} height={220} /> : <WorkerIllustration width={220} height={220} />}
          <div className={isOwner ? 'register-pill owner' : 'register-pill worker'}>
            {isOwner ? 'Owner Registration' : 'Worker Registration'}
          </div>
        </aside>

        <div className="glass-panel register-panel">
          <h3>Register as {isOwner ? 'an Owner' : 'a Worker'}</h3>
          <p>Complete your profile so HireHub can connect the right work to the right people.</p>

          <form onSubmit={handleSubmit}>
            <Field icon={User} label="Full Name" value={isOwner ? ownerForm.full_name : workerForm.full_name} onChange={(value) => (isOwner ? updateOwner('full_name', value) : updateWorker('full_name', value))} />
            {isOwner && <Field icon={Mail} label="Email Address" type="email" value={ownerForm.email} onChange={(value) => updateOwner('email', value)} />}
            <Field icon={Phone} label="Phone Number" value={isOwner ? ownerForm.phone_number : workerForm.phone_number} onChange={(value) => (isOwner ? updateOwner('phone_number', value) : updateWorker('phone_number', value))} />

            <div className="form-group">
              <label className="form-label">Password <span>*</span></label>
              <div className="input-wrapper">
                <Lock className="input-icon" />
                <input className="form-input password-input" type={showPassword ? 'text' : 'password'} value={isOwner ? ownerForm.password : workerForm.password} onChange={(event) => (isOwner ? updateOwner('password', event.target.value) : updateWorker('password', event.target.value))} placeholder="Minimum 6 characters" />
                <button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {isOwner ? (
              <>
                <SelectField icon={Building} label="Work Type" value={ownerForm.work_type} onChange={(value) => updateOwner('work_type', value)} options={['Property Developer', 'Factory Owner', 'Shop Owner', 'Home Owner']} />
                <div className="two-columns">
                  <Field icon={Users} label="Number of People Needed" type="number" value={ownerForm.people_needed} onChange={(value) => updateOwner('people_needed', value)} />
                  <Field icon={MapPin} label="Location of Work" value={ownerForm.location} onChange={(value) => updateOwner('location', value)} />
                </div>
                <SelectField icon={Briefcase} label="Skills Required" value={ownerForm.skills_required} onChange={(value) => updateOwner('skills_required', value)} options={['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cook', 'Cleaning']} />
                <Textarea label="Additional Notes" value={ownerForm.additional_notes} onChange={(value) => updateOwner('additional_notes', value)} />
              </>
            ) : (
              <>
                <SelectField icon={Briefcase} label="Skills" value={workerForm.skills} onChange={(value) => updateWorker('skills', value)} options={['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cook', 'Cleaning']} />
                <Field icon={MapPin} label="Preferred Work Location" value={workerForm.location} onChange={(value) => updateWorker('location', value)} />
                <div className="radio-row">
                  {['Male', 'Female'].map((option) => (
                    <label key={option}>
                      <input type="radio" name="gender" value={option} checked={workerForm.gender === option} onChange={(event) => updateWorker('gender', event.target.value)} />
                      {option}
                    </label>
                  ))}
                </div>
                <Field icon={MapPin} label="Current Address" value={workerForm.current_address} onChange={(value) => updateWorker('current_address', value)} />
              </>
            )}

            <button type="submit" className={isOwner ? 'btn btn-owner full-button' : 'btn btn-worker full-button'} disabled={loading}>
              {loading ? 'Submitting...' : `Register as ${isOwner ? 'Owner' : 'Worker'}`}
            </button>
          </form>
        </div>
      </div>
      <SkylineFooter />
    </section>
  );
}

function Field({ icon: Icon, label, value, onChange, type = 'text' }) {
  return (
    <div className="form-group">
      <label className="form-label">{label} <span>*</span></label>
      <div className="input-wrapper">
        <Icon className="input-icon" />
        <input className="form-input" type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={label} />
      </div>
    </div>
  );
}

function SelectField({ icon: Icon, label, value, onChange, options }) {
  return (
    <div className="form-group">
      <label className="form-label">{label} <span>*</span></label>
      <div className="input-wrapper">
        <Icon className="input-icon" />
        <select className="form-select" value={value} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>
    </div>
  );
}

function Textarea({ label, value, onChange }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <textarea className="form-textarea" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Provide additional details about the job, requirements etc." />
    </div>
  );
}
