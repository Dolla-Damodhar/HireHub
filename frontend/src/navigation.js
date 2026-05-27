export const ownerRoutes = [
  { label: 'Raise Request', path: '/raise-request', key: 'raiseRequest' },
  { label: 'Requests Raised', path: '/requests-raised', key: 'requestsRaised' },
  { label: 'Worker Updates', path: '/worker-updates', key: 'workerUpdates' },
  { label: 'Stats Summary', path: '/summary', key: 'summary' },
];

export const workerRoutes = [
  { label: 'Requests Came', path: '/requests-came', key: 'requestsCame' },
  { label: 'Active Work', path: '/active-work', key: 'activeWork' },
  { label: 'Earnings', path: '/earnings', key: 'earnings' },
];

export const getDefaultRouteForRole = (role) => {
  if (role === 'admin') return '/admin';
  if (role === 'owner') return '/raise-request';
  if (role === 'worker') return '/requests-came';
  return '/';
};
