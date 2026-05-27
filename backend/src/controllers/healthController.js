export const healthCheck = (req, res) => {
  res.json({ status: 'healthy', time: new Date() });
};
