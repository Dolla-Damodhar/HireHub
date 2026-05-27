import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetOwnerJobsAPI } from '../../redux/services/ownerService';

export default function Summary() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const jobs = useSelector((state) => state.owner.jobs);

  useEffect(() => {
    if (user?.id) {
      dispatch(GetOwnerJobsAPI(user.id));
    }
  }, [dispatch, user?.id]);

  const stats = useMemo(() => [
    { label: 'Open Requests', value: jobs.filter((job) => job.status === 'open').length, color: '#0A73FF' },
    { label: 'In Progress', value: jobs.filter((job) => ['assigned', 'in_progress', 'completed'].includes(job.status)).length, color: '#F26B21' },
    { label: 'Paid & Closed', value: jobs.filter((job) => job.status === 'paid').length, color: '#2BB35F' },
  ], [jobs]);

  return (
    <>
      <section className="glass-panel">
        <h3>Request Summary</h3>
        <div className="summary-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card summary-card" style={{ borderTopColor: stat.color }}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
