import { useEffect, useState } from 'react';
import { ChevronRight, CreditCard } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetAssignedWorkersAPI,
  GetUnverifiedUsersAPI,
  RejectUserAPI,
  VerifyUserAPI,
} from '../../redux/services/adminService';
import { OwnerIllustration, WorkerIllustration } from '../../components/Illustrations';

export default function AdminDashboard({ showAlert }) {
  const dispatch = useDispatch();
  const [tab, setTab] = useState('owners');
  const { unverifiedOwners, unverifiedWorkers, assignedWorkers } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(GetUnverifiedUsersAPI());
    dispatch(GetAssignedWorkersAPI());
  }, [dispatch]);

  const verify = async (id) => {
    const result = await dispatch(VerifyUserAPI(id));
    if (VerifyUserAPI.fulfilled.match(result)) {
      showAlert('success', 'User successfully verified and registered!');
      dispatch(GetUnverifiedUsersAPI());
      dispatch(GetAssignedWorkersAPI());
    } else {
      showAlert('error', result.payload || 'Verification failed.');
    }
  };

  const reject = async (id) => {
    const result = await dispatch(RejectUserAPI(id));
    if (RejectUserAPI.fulfilled.match(result)) {
      showAlert('success', 'User request rejected and deleted.');
      dispatch(GetUnverifiedUsersAPI());
    } else {
      showAlert('error', result.payload || 'Rejection failed.');
    }
  };

  const rows = tab === 'owners' ? unverifiedOwners : unverifiedWorkers;

  return (
    <div className="admin-stack">
      <section className="glass-panel">
        <h3>Owner & Worker Verifications</h3>
        <p className="muted-copy">Review and verify newly registered owners and workers.</p>

        <div className="admin-tabs">
          <button type="button" className={tab === 'owners' ? 'active owner' : ''} onClick={() => setTab('owners')}>Owners ({unverifiedOwners.length})</button>
          <button type="button" className={tab === 'workers' ? 'active worker' : ''} onClick={() => setTab('workers')}>Workers ({unverifiedWorkers.length})</button>
        </div>

        <h4>Unverified {tab === 'owners' ? 'Owners' : 'Workers'}</h4>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>{tab === 'owners' ? 'Work Type' : 'Skills'}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan="5" className="table-empty">No unverified {tab} pending review.</td></tr>
              ) : rows.map((row) => (
                <tr key={row.id}>
                  <td className="user-cell">
                    {tab === 'owners' ? <OwnerIllustration width={40} height={40} /> : <WorkerIllustration width={40} height={40} />}
                    <strong>{row.full_name}</strong>
                  </td>
                  <td>{row.email || 'N/A'}</td>
                  <td>{row.phone_number}</td>
                  <td className={tab === 'owners' ? 'owner-text' : 'green-text'}>{tab === 'owners' ? row.work_type : row.skills}</td>
                  <td>
                    <div className="table-actions">
                      <button type="button" onClick={() => verify(row.id)} className="btn btn-admin small-button">Verify</button>
                      <button type="button" onClick={() => reject(row.id)} className="btn btn-owner small-button">Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="view-all">View All <ChevronRight size={16} /></div>
      </section>

      <section className="glass-panel">
        <h4>Assigned Worker</h4>
        {(assignedWorkers.length ? assignedWorkers : [{ full_name: 'Ashok Patel', email: 'ashok.patel@email.com', phone_number: '+91 98765 67890', budget: 2000, status: 'paid' }]).map((worker, index) => (
          <article key={`${worker.full_name}-${index}`} className="glass-card assigned-worker">
            <WorkerIllustration width={50} height={50} />
            <div>
              <strong>{worker.full_name}</strong>
              <span>{worker.email || 'N/A'}</span>
              <span>{worker.phone_number}</span>
            </div>
            <span className="payment-chip"><CreditCard size={16} /> ₹{worker.budget?.toLocaleString()} {worker.status === 'paid' ? 'Paid' : 'Completed'}</span>
            <button type="button" className="btn btn-admin small-button">View Profile</button>
          </article>
        ))}
      </section>
    </div>
  );
}
