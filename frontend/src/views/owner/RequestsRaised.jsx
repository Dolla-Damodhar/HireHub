import { useEffect } from 'react';
import { Briefcase, CheckCircle, Clock, MapPin } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { GetOwnerJobsAPI, PayWorkerAPI } from '../../redux/services/ownerService';

const formatStatus = (status = 'open') => status.replace(/_/g, ' ').toUpperCase();

export default function RequestsRaised({ showAlert }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const jobs = useSelector((state) => state.owner.jobs);

  useEffect(() => {
    if (user?.id) {
      dispatch(GetOwnerJobsAPI(user.id));
    }
  }, [dispatch, user?.id]);

  const handlePay = async (jobId) => {
    const result = await dispatch(PayWorkerAPI(jobId));
    if (PayWorkerAPI.fulfilled.match(result)) {
      showAlert('success', 'Payment processed successfully.');
      dispatch(GetOwnerJobsAPI(user.id));
    } else {
      showAlert('error', result.payload || 'Payment failed.');
    }
  };

  return (
    <>
      <section className="glass-panel">
        <h3>Requests Raised</h3>
        <p className="muted-copy">Track each work request from creation through worker assignment, progress, completion, and payment.</p>

        {jobs.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="request-list">
            {jobs.map((job) => (
              <article key={job.id} className="glass-card request-card">
                <div className="request-card-header">
                  <div>
                    <h4>{job.title}</h4>
                    <div className="request-meta">
                      <span><MapPin size={12} /> {job.location}</span>
                      <span><Briefcase size={12} /> {job.skills_required}</span>
                    </div>
                  </div>
                  <span className={`status-chip ${job.status}`}>{formatStatus(job.status)}</span>
                </div>

                <p className="request-details"><strong>Details:</strong> {job.additional_notes || 'No description notes.'}</p>

                <div className="request-footer">
                  <strong className="budget">Budget: ₹{job.budget?.toLocaleString()}</strong>
                  {job.assignment ? (
                    <div className="worker-inline">
                      <span>Worker: <strong>{job.assignment.worker_name}</strong>{job.assignment.worker_phone ? ` (${job.assignment.worker_phone})` : ''}</span>
                      {job.status === 'completed' && <button type="button" onClick={() => handlePay(job.id)} className="btn btn-worker small-button">Pay Worker</button>}
                      {job.status === 'paid' && <span className="paid-chip"><CheckCircle size={14} /> Paid & Cleared</span>}
                      {!['completed', 'paid'].includes(job.status) && <span className="progress-chip"><Clock size={12} /> {job.assignment.assignment_status?.toUpperCase()}</span>}
                    </div>
                  ) : (
                    <span className="muted-copy">Awaiting skill-matched workers...</span>
                  )}
                </div>

                {job.assignment && (
                  <div className="assignment-grid">
                    <Info label="Worker Name" value={job.assignment.worker_name} />
                    <Info label="Phone" value={job.assignment.worker_phone || 'N/A'} />
                    <Info label="Skill" value={job.assignment.worker_skills || 'N/A'} green />
                    <Info label="Location" value={job.assignment.worker_location || 'N/A'} />
                  </div>
                )}

                <div className="progress-grid">
                  {['open', 'assigned', 'in_progress', 'completed'].map((step) => (
                    <span key={step} className={job.status === step || (step === 'assigned' && job.assignment) ? 'active' : ''}>{formatStatus(step)}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <Briefcase size={40} />
      <p>You haven't posted any work requirements yet.</p>
      <small>Use Raise Request to post your first job.</small>
    </div>
  );
}

function Info({ label, value, green }) {
  return (
    <div>
      <small>{label}</small>
      <strong className={green ? 'green-text' : ''}>{value}</strong>
    </div>
  );
}
