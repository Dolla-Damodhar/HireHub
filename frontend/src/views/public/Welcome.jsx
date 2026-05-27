import { useNavigate } from 'react-router-dom';
import { HireHubLogo, OwnerIllustration, SkylineFooter, WorkerIllustration } from '../../components/Illustrations';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <section className="welcome-screen animate-fade-in">
      <HireHubLogo />
      <h2>Welcome to HireHub!</h2>
      <p>Get started as an Owner or Worker. Easily connect and simplify hiring and work.</p>

      <div className="welcome-options">
        <div className="glass-card welcome-card owner-card">
          <OwnerIllustration />
          <button type="button" onClick={() => navigate('/register/owner')} className="btn btn-owner">
            I'm an Owner
          </button>
        </div>

        <div className="glass-card welcome-card worker-card">
          <WorkerIllustration />
          <button type="button" onClick={() => navigate('/register/worker')} className="btn btn-worker">
            I'm a Worker
          </button>
        </div>
      </div>

      <div className="auth-switch">
        Already have an account? <button type="button" onClick={() => navigate('/login')}>Login</button>
      </div>
      <SkylineFooter />
    </section>
  );
}
