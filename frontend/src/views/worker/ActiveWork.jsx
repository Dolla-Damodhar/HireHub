import { useEffect } from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { GetWorkerActiveJobAPI, UpdateWorkerJobStatusAPI } from '../../redux/services/workerService';

const steps = [
  { status: 'accepted', label: '1. Accepted' },
  { status: 'arrived', label: '2. Arrived at Site' },
  { status: 'in_progress', label: '3. In Progress' },
  { status: 'completed', label: '4. Completed' },
];

export default function ActiveWork({ showAlert }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const activeJob = useSelector((state) => state.worker.activeJob);

  useEffect(() => {
    if (user?.id) {
      dispatch(GetWorkerActiveJobAPI(user.id));
    }
  }, [dispatch, user?.id]);

  const updateStatus = async (status) => {
    const result = await dispatch(UpdateWorkerJobStatusAPI({ jobId: activeJob.id, workerId: user.id, status }));
    if (UpdateWorkerJobStatusAPI.fulfilled.match(result)) {
      showAlert('success', `Progress updated: ${status.toUpperCase()}`);
      dispatch(GetWorkerActiveJobAPI(user.id));
    } else {
      showAlert('error', result.payload || 'Failed to update job status.');
    }
  };

  return (
    <>
      <section className="glass-panel">
        <h3>Active Job Progress Tracker</h3>
        {!activeJob ? (
          <div className="empty-state">
            <Clock size={40} />
            <p>No active jobs in progress.</p>
            <small>Accept a matching job above to get started.</small>
          </div>
        ) : (
          <article className="glass-card active-job-card">
            <header>
              <h4>{activeJob.title}</h4>
              <p>Owner: <strong>{activeJob.owner_name}</strong> ({activeJob.owner_phone})</p>
              <p>Address: <strong>{activeJob.location}</strong></p>
            </header>

            <div className="step-row">
              {steps.map((step) => (
                <span key={step.status} className={isComplete(activeJob.assignment_status, step.status) ? 'complete' : ''}>{step.label}</span>
              ))}
            </div>

            <div className="card-actions">
              {activeJob.assignment_status === 'accepted' && <button type="button" onClick={() => updateStatus('arrived')} className="btn btn-worker full-button">I Have Arrived at Location</button>}
              {activeJob.assignment_status === 'arrived' && <button type="button" onClick={() => updateStatus('in_progress')} className="btn btn-admin full-button">Start Working Now</button>}
              {activeJob.assignment_status === 'in_progress' && <button type="button" onClick={() => updateStatus('completed')} className="btn btn-worker full-button">Mark Work as Completed</button>}
              {activeJob.assignment_status === 'completed' && <div className="completion-banner"><CheckCircle size={18} /> Work completed! Waiting for owner's payment validation.</div>}
            </div>
          </article>
        )}
      </section>
    </>
  );
}

function isComplete(current, step) {
  const order = ['accepted', 'arrived', 'in_progress', 'completed'];
  return order.indexOf(current) >= order.indexOf(step);
}
