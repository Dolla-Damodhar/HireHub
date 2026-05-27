import { Bell, Briefcase, CreditCard, LogOut, MapPin, Plus, Settings, ShieldCheck, TrendingUp, User, Clock } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import { OwnerIllustration, WorkerIllustration } from '../Illustrations';
import { ownerRoutes, workerRoutes } from '../../navigation';

const IconByKey = {
  raiseRequest: Plus,
  requestsRaised: Briefcase,
  workerUpdates: Bell,
  summary: TrendingUp,
  requestsCame: Bell,
  activeWork: Clock,
  earnings: CreditCard,
};

function Badge({ children, color = '#F26B21' }) {
  if (!children) return null;
  return <span className="sidebar-badge" style={{ background: color }}>{children}</span>;
}

function SidebarLink({ route, count, badgeColor }) {
  const Icon = IconByKey[route.key] || Briefcase;

  return (
    <NavLink to={route.path} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
      <span className="sidebar-link-main">
        <Icon size={18} />
        {route.label}
      </span>
      <Badge color={badgeColor}>{count}</Badge>
    </NavLink>
  );
}

export default function DashboardShell() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const owner = useSelector((state) => state.owner);
  const worker = useSelector((state) => state.worker);
  const admin = useSelector((state) => state.admin);

  const headerNotificationCount = user?.role === 'owner'
    ? owner.notifications.filter((notification) => !notification.is_read).length
    : user?.role === 'worker'
      ? worker.notifications.filter((notification) => !notification.is_read).length
      : admin.unverifiedOwners.length + admin.unverifiedWorkers.length;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleNotificationsClick = () => {
    if (user?.role === 'owner') {
      navigate('/worker-updates');
      return;
    }

    if (user?.role === 'worker') {
      navigate('/requests-came');
      return;
    }

    navigate('/admin');
  };

  return (
    <div className="dashboard-layout animate-fade-in">
      <aside className="dashboard-sidebar">
        <div className="dashboard-profile">
          {user?.role === 'admin' ? (
            <div className="profile-avatar">
              <User size={30} />
            </div>
          ) : user?.role === 'owner' ? (
            <OwnerIllustration width={60} height={60} />
          ) : (
            <WorkerIllustration width={60} height={60} />
          )}

          <div className="profile-name">{user?.role === 'admin' ? 'Admin' : user?.full_name}</div>
          <div className="profile-role">{user?.role} Panel</div>
        </div>

        {user?.role === 'admin' && (
          <nav className="sidebar-nav">
            <NavLink to="/admin" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="sidebar-link-main"><ShieldCheck size={18} /> Verifications</span>
              <Badge>{admin.unverifiedOwners.length + admin.unverifiedWorkers.length}</Badge>
            </NavLink>
            <span className="sidebar-muted"><Briefcase size={18} /> Jobs</span>
            <span className="sidebar-muted"><CreditCard size={18} /> Payments</span>
            <span className="sidebar-muted"><Settings size={18} /> Settings</span>
          </nav>
        )}

        {user?.role === 'owner' && (
          <nav className="sidebar-nav">
            {ownerRoutes.map((route) => (
              <SidebarLink
                key={route.path}
                route={route}
                count={route.key === 'requestsRaised' ? owner.jobs.length : route.key === 'workerUpdates' ? owner.notifications.filter((n) => !n.is_read).length : null}
                badgeColor={route.key === 'workerUpdates' ? '#0A73FF' : '#F26B21'}
              />
            ))}
            <span className="sidebar-muted"><MapPin size={18} /> {user.location || 'All India'}</span>
          </nav>
        )}

        {user?.role === 'worker' && (
          <nav className="sidebar-nav">
            {workerRoutes.map((route) => (
              <SidebarLink
                key={route.path}
                route={route}
                count={route.key === 'requestsCame' ? worker.notifications.length : route.key === 'activeWork' && worker.activeJob ? 1 : null}
                badgeColor="#2BB35F"
              />
            ))}
            <span className="sidebar-muted"><MapPin size={18} /> {user.location || 'All India'}</span>
          </nav>
        )}

        <button type="button" onClick={handleLogout} className="btn btn-secondary logout-button">
          <LogOut size={16} /> Logout
        </button>
      </aside>

      <main className="dashboard-content">
        <header className="dashboard-header">
          <div className="dashboard-title">
            <div className="dashboard-title-icon">
              <Briefcase size={20} />
            </div>
            <h2>{user?.role === 'admin' ? 'System Administrator Portal' : `HireHub ${user?.role === 'owner' ? 'Owner' : 'Worker'} Dashboard`}</h2>
          </div>
          <div className="dashboard-actions">
            <span>{user?.role === 'admin' ? 'Admin Profile' : `${user?.role === 'owner' ? 'Owner' : 'Worker'} ID: #${user?.id}`}</span>
            <button type="button" className="header-bell" onClick={handleNotificationsClick} aria-label="Open notifications">
              <Bell size={18} />
              <span>{headerNotificationCount}</span>
            </button>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}
