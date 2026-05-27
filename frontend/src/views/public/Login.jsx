import { useState } from 'react';
import { Dialog, DialogContent, IconButton } from '@mui/material';
import { useFormik } from 'formik';
import {
  Briefcase,
  Building,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
  Users,
  X,
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { LoginAPI, RegisterAPI } from '../../redux/services/authService';
import { getDefaultRouteForRole } from '../../navigation';
import { OwnerIllustration, WorkerIllustration } from '../../components/Illustrations';

const ownerInitialValues = {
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

const workerInitialValues = {
  full_name: '',
  phone_number: '',
  password: '',
  skills: 'Plumber',
  location: '',
  current_address: '',
  gender: 'Male',
};

const loginSchema = Yup.object({
  phone_number: Yup.string().trim().required('Phone number or username is required.'),
  password: Yup.string().required('Password is required.'),
});

const ownerSchema = Yup.object({
  full_name: Yup.string().trim().required('Full name is required.'),
  email: Yup.string().email('Enter a valid email address.').required('Email is required.'),
  phone_number: Yup.string().trim().required('Phone number is required.'),
  password: Yup.string().min(6, 'Password must be at least 6 characters.').required('Password is required.'),
  work_type: Yup.string().required('Work type is required.'),
  location: Yup.string().trim().required('Location is required.'),
  people_needed: Yup.number().min(1, 'At least one person is required.').required('People needed is required.'),
  skills_required: Yup.string().required('Skill is required.'),
});

const workerSchema = Yup.object({
  full_name: Yup.string().trim().required('Full name is required.'),
  phone_number: Yup.string().trim().required('Phone number is required.'),
  password: Yup.string().min(6, 'Password must be at least 6 characters.').required('Password is required.'),
  skills: Yup.string().required('Skill is required.'),
  location: Yup.string().trim().required('Preferred location is required.'),
  gender: Yup.string().required('Gender is required.'),
});

export default function Login({ showAlert }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loading = useSelector((state) => state.auth.loading);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [registerRole, setRegisterRole] = useState(null);

  const loginFormik = useFormik({
    initialValues: {
      phone_number: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      const result = await dispatch(LoginAPI(values));
      if (LoginAPI.fulfilled.match(result)) {
        const user = result.payload.user;
        showAlert('success', `Welcome back, ${user.full_name || 'Admin'}!`);
        navigate(getDefaultRouteForRole(user.role));
        return;
      }

      showAlert('error', result.payload?.error || result.payload || 'Login failed.');
    },
  });

  return (
    <section className="auth-page login-reference-page animate-fade-in">
      <div className="login-reference-card">
        <header className="login-reference-header">
          <BrandMark />
          <div className="login-register-actions">
            <button type="button" className="outline-register-btn worker" onClick={() => setRegisterRole('worker')}>
              <User size={22} />
              Register as Worker
            </button>
            <button type="button" className="outline-register-btn owner" onClick={() => setRegisterRole('owner')}>
              <User size={22} />
              Register as Owner
            </button>
          </div>
        </header>

        <div className="login-card-divider" />

        <main className="login-reference-main">
          <h1>Welcome to HireHub</h1>
          <p>Sign in to manage requests, worker updates, active jobs, and payments from one focused workspace.</p>

          <form className="reference-login-form" onSubmit={loginFormik.handleSubmit} noValidate>
            <FormikField
              formik={loginFormik}
              name="phone_number"
              label="Phone Number or Username"
              placeholder="Enter phone number or 'admin'"
              icon={Phone}
            />

            <FormikField
              formik={loginFormik}
              name="password"
              label="Password"
              placeholder="Enter account password"
              icon={Lock}
              type={showLoginPassword ? 'text' : 'password'}
              rightAction={(
                <button type="button" className="password-toggle" onClick={() => setShowLoginPassword((value) => !value)} aria-label={showLoginPassword ? 'Hide password' : 'Show password'}>
                  {showLoginPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              )}
            />

            <button type="submit" className="reference-signin-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="terms-copy">
            By signing in, you agree to our <button type="button">Terms of Service</button> and <button type="button">Privacy Policy</button>.
          </div>
        </main>
      </div>

      <RegistrationDialog
        loading={loading}
        open={Boolean(registerRole)}
        role={registerRole}
        showPassword={showRegisterPassword}
        onClose={() => setRegisterRole(null)}
        onTogglePassword={() => setShowRegisterPassword((value) => !value)}
        showAlert={showAlert}
      />
    </section>
  );
}

function RegistrationDialog({ loading, open, role, showPassword, onClose, onTogglePassword, showAlert }) {
  const dispatch = useDispatch();
  const isOwner = role === 'owner';
  const validationSchema = isOwner ? ownerSchema : workerSchema;
  const initialValues = isOwner ? ownerInitialValues : workerInitialValues;

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema,
    onSubmit: async (values, helpers) => {
      const payload = isOwner
        ? {
            role: 'owner',
            full_name: values.full_name,
            email: values.email,
            phone_number: values.phone_number,
            password: values.password,
            work_type: values.work_type,
            location: values.location,
            people_needed: Number.parseInt(values.people_needed, 10) || 1,
            skills: values.skills_required,
            additional_notes: values.additional_notes,
          }
        : {
            role: 'worker',
            full_name: values.full_name,
            phone_number: values.phone_number,
            password: values.password,
            skills: values.skills,
            location: values.location,
            additional_notes: values.current_address,
            gender: values.gender,
          };

      const result = await dispatch(RegisterAPI(payload));
      if (RegisterAPI.fulfilled.match(result)) {
        showAlert('success', result.payload.message || 'Registration successful.');
        helpers.resetForm();
        onClose();
        return;
      }

      showAlert('error', result.payload?.error || result.payload || 'Registration failed.');
    },
  });

  const closeDialog = () => {
    formik.resetForm();
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={closeDialog}
      fullWidth
      maxWidth="md"
      PaperProps={{ className: 'mui-register-dialog-paper' }}
    >
      <IconButton className="mui-dialog-close" onClick={closeDialog} aria-label="Close registration dialog">
        <X size={20} />
      </IconButton>

      <DialogContent className="mui-register-dialog-content">
        <aside className="mui-register-visual">
          {isOwner ? <OwnerIllustration width={190} height={190} /> : <WorkerIllustration width={190} height={190} />}
          <span className={isOwner ? 'register-pill owner' : 'register-pill worker'}>
            {isOwner ? 'Owner Registration' : 'Worker Registration'}
          </span>
        </aside>

        <section className="mui-register-form-area">
          <h2>Register as {isOwner ? 'an Owner' : 'a Worker'}</h2>
          <p>Complete your profile so HireHub can connect the right work to the right people.</p>

          <form onSubmit={formik.handleSubmit} noValidate>
            <FormikField formik={formik} name="full_name" label="Full Name" placeholder="Full Name" icon={User} />
            {isOwner && <FormikField formik={formik} name="email" label="Email Address" placeholder="Email Address" type="email" icon={Mail} />}
            <FormikField formik={formik} name="phone_number" label="Phone Number" placeholder="Phone Number" icon={Phone} />
            <FormikField
              formik={formik}
              name="password"
              label="Password"
              placeholder="Minimum 6 characters"
              icon={Lock}
              type={showPassword ? 'text' : 'password'}
              rightAction={(
                <button type="button" className="password-toggle" onClick={onTogglePassword} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              )}
            />

            {isOwner ? (
              <>
                <FormikSelect formik={formik} name="work_type" label="Work Type" icon={Building} options={['Property Developer', 'Factory Owner', 'Shop Owner', 'Home Owner']} />
                <div className="two-columns">
                  <FormikField formik={formik} name="people_needed" label="Number of People Needed" type="number" placeholder="Number of People" icon={Users} />
                  <FormikField formik={formik} name="location" label="Location of Work" placeholder="Location of Work" icon={MapPin} />
                </div>
                <FormikSelect formik={formik} name="skills_required" label="Skills Required" icon={Briefcase} options={['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cook', 'Cleaning']} />
                <FormikTextarea formik={formik} name="additional_notes" label="Additional Notes" placeholder="Provide additional details about the job, requirements etc." />
              </>
            ) : (
              <>
                <FormikSelect formik={formik} name="skills" label="Skills" icon={Briefcase} options={['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cook', 'Cleaning']} />
                <FormikField formik={formik} name="location" label="Preferred Work Location" placeholder="Location you're willing to work in" icon={MapPin} />
                <div className="radio-row">
                  {['Male', 'Female'].map((option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name="gender"
                        value={option}
                        checked={formik.values.gender === option}
                        onChange={formik.handleChange}
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {formik.touched.gender && formik.errors.gender && <div className="field-error">{formik.errors.gender}</div>}
                <FormikField formik={formik} name="current_address" label="Current Address" placeholder="Current Address" icon={MapPin} />
              </>
            )}

            <button type="submit" className={isOwner ? 'btn btn-owner full-button' : 'btn btn-worker full-button'} disabled={loading}>
              {loading ? 'Submitting...' : `Register as ${isOwner ? 'Owner' : 'Worker'}`}
            </button>
          </form>
        </section>
      </DialogContent>
    </Dialog>
  );
}

function BrandMark() {
  return (
    <div className="reference-brand">
      <Briefcase size={48} />
      <span>HireHub</span>
    </div>
  );
}

function FormikField({ formik, name, label, placeholder, icon: Icon, type = 'text', rightAction }) {
  const hasError = Boolean(formik.touched[name] && formik.errors[name]);

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={name}>{label}</label>
      <div className={`input-wrapper ${hasError ? 'has-error' : ''}`}>
        <Icon className="input-icon" />
        <input
          id={name}
          name={name}
          type={type}
          className={`form-input ${rightAction ? 'password-input' : ''}`}
          placeholder={placeholder}
          value={formik.values[name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {rightAction}
      </div>
      {hasError && <div className="field-error">{formik.errors[name]}</div>}
    </div>
  );
}

function FormikSelect({ formik, name, label, icon: Icon, options }) {
  const hasError = Boolean(formik.touched[name] && formik.errors[name]);

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={name}>{label}</label>
      <div className={`input-wrapper ${hasError ? 'has-error' : ''}`}>
        <Icon className="input-icon" />
        <select
          id={name}
          name={name}
          className="form-select"
          value={formik.values[name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>
      {hasError && <div className="field-error">{formik.errors[name]}</div>}
    </div>
  );
}

function FormikTextarea({ formik, name, label, placeholder }) {
  const hasError = Boolean(formik.touched[name] && formik.errors[name]);

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={name}>{label}</label>
      <textarea
        id={name}
        name={name}
        className={`form-textarea ${hasError ? 'has-error' : ''}`}
        placeholder={placeholder}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {hasError && <div className="field-error">{formik.errors[name]}</div>}
    </div>
  );
}
