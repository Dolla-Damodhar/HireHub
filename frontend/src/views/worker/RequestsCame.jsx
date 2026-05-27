import { useEffect } from 'react';
import { Bell, Check, CheckCircle, XCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  AcceptWorkerJobAPI,
  GetWorkerNotificationsAPI,
  MarkWorkerNotificationReadAPI,
  RejectWorkerNotificationAPI,
} from '../../redux/services/workerService';

export default function RequestsCame({ showAlert }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const notifications = useSelector((state) => state.worker.notifications);

  useEffect(() => {
    if (user?.id) {
      dispatch(GetWorkerNotificationsAPI(user.id));
    }
  }, [dispatch, user?.id]);

  const accept = async (notification) => {
    const result = await dispatch(AcceptWorkerJobAPI({ jobId: notification.job_id, workerId: user.id }));
    if (AcceptWorkerJobAPI.fulfilled.match(result)) {
      await dispatch(MarkWorkerNotificationReadAPI(notification.id));
      dispatch(GetWorkerNotificationsAPI(user.id));
      showAlert('success', 'Job accepted! Open Active Work to track progress.');
    } else {
      showAlert('error', result.payload || 'Job acceptance failed.');
    }
  };

  const reject = async (notification) => {
    const result = await dispatch(RejectWorkerNotificationAPI({ notificationId: notification.id, workerId: user.id }));
    if (RejectWorkerNotificationAPI.fulfilled.match(result)) {
      dispatch(GetWorkerNotificationsAPI(user.id));
      showAlert('info', 'Job rejected. It has been removed from your notifications.');
    } else {
      showAlert('error', result.payload || 'Unable to reject this job.');
    }
  };

  return (
    <>
      <section className="glass-panel">
        <h3 className="section-title"><Bell size={22} /> Requests Came</h3>
        <p className="muted-copy">Owner requests below match your registered skill (<strong>{user.skills}</strong>).</p>

        {notifications.length === 0 ? (
          <div className="empty-state">
            <CheckCircle size={40} />
            <p>All matched up!</p>
            <small>You'll get a real-time notification as soon as an owner matches your skills.</small>
          </div>
        ) : (
          <div className="request-list">
            {notifications.map((notification) => (
              <article key={notification.id} className={`glass-card worker-request ${notification.is_read ? 'read' : ''}`}>
                <div className="worker-request-header">
                  <div>
                    <h4>{notification.title}</h4>
                    <p>{notification.message}</p>
                    <div className="request-meta dense">
                      <span>Owner: <strong>{notification.owner_name || 'Owner'}</strong></span>
                      <span>Budget: <strong className="green-text">₹{notification.budget?.toLocaleString()}</strong></span>
                      <span>Location: <strong>{notification.location}</strong></span>
                      <span>Skill: <strong>{notification.skills_required}</strong></span>
                    </div>
                  </div>
                  <span className="new-chip">NEW REQUEST</span>
                </div>

                <div className="card-actions">
                  <button type="button" onClick={() => accept(notification)} className="btn btn-worker small-button"><Check size={16} /> Accept</button>
                  <button type="button" onClick={() => reject(notification)} className="btn btn-owner small-button"><XCircle size={16} /> Reject</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
