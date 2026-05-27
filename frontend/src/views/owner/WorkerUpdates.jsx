import { useEffect } from 'react';
import { Bell, Clock } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { GetOwnerNotificationsAPI, MarkOwnerNotificationReadAPI } from '../../redux/services/ownerService';

const formatStatus = (status = 'open') => status.replace(/_/g, ' ').toUpperCase();

export default function WorkerUpdates() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const notifications = useSelector((state) => state.owner.notifications);

  useEffect(() => {
    if (user?.id) {
      dispatch(GetOwnerNotificationsAPI(user.id));
    }
  }, [dispatch, user?.id]);

  const markRead = async (id) => {
    const result = await dispatch(MarkOwnerNotificationReadAPI({ id, ownerId: user.id }));
    if (MarkOwnerNotificationReadAPI.fulfilled.match(result)) {
      dispatch(GetOwnerNotificationsAPI(user.id));
    }
  };

  return (
    <>
      <section className="glass-panel">
        <h3 className="section-title"><Bell size={22} /> Worker Updates</h3>
        <p className="muted-copy">Notifications appear here when a worker accepts one of your raised requests.</p>

        {notifications.length === 0 ? (
          <div className="empty-state">
            <Clock size={40} />
            <p>No worker updates yet.</p>
            <small>Once a matching worker accepts, their details will appear here.</small>
          </div>
        ) : (
          <div className="request-list">
            {notifications.map((notification) => (
              <article key={notification.id} className={`glass-card notification-card ${notification.is_read ? 'read' : ''}`}>
                <div className="notification-header">
                  <div>
                    <h4>{notification.title}</h4>
                    <p>{notification.message}</p>
                  </div>
                  {!notification.is_read && (
                    <button type="button" className="btn btn-admin small-button" onClick={() => markRead(notification.id)}>
                      Mark Read
                    </button>
                  )}
                </div>

                <div className="notification-grid">
                  <div>
                    <small>Accepted Worker</small>
                    <strong>{notification.worker_name || 'Worker assigned'}</strong>
                    <span>{notification.worker_phone || 'Phone not available'}</span>
                    <span>{notification.worker_email || 'Email not available'}</span>
                    <em>{notification.worker_skills}</em>
                  </div>
                  <div>
                    <small>Request Details</small>
                    <strong>{notification.skills_required}</strong>
                    <span>{notification.location}</span>
                    <em>₹{notification.budget?.toLocaleString()}</em>
                    <span>Status: {formatStatus(notification.assignment_status || notification.job_status)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
