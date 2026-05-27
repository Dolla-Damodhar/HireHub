import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetWorkerHistoryAPI } from '../../redux/services/workerService';

export default function Earnings() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const history = useSelector((state) => state.worker.history);
  const total = history.reduce((sum, item) => sum + (item.budget || 0), 0);

  useEffect(() => {
    if (user?.id) {
      dispatch(GetWorkerHistoryAPI(user.id));
    }
  }, [dispatch, user?.id]);

  return (
    <>
      <section className="glass-panel earnings-panel">
        <h3>Earnings Summary</h3>
        <p className="muted-copy">Your verified work payments history.</p>

        <div className="earnings-card">
          <span>Total Earned</span>
          <strong>₹{total.toLocaleString()}</strong>
          <small>From {history.length} completed & paid jobs.</small>
        </div>

        <h4>Completed Jobs Log</h4>
        {history.length === 0 ? (
          <p className="empty-line">No history of payments yet.</p>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-row">
                <div>
                  <strong>{item.title}</strong>
                  <span>Client: {item.owner_name}</span>
                </div>
                <b>+₹{item.budget?.toLocaleString()}</b>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
