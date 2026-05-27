export const normalizeSkill = (value = '') => value.toString().trim().toLowerCase();

export const skillMatches = (workerSkills = '', requiredSkill = '') => {
  const required = normalizeSkill(requiredSkill);
  if (!required) return false;

  return workerSkills
    .split(',')
    .map(normalizeSkill)
    .some(skill => skill === required || skill.includes(required) || required.includes(skill));
};
