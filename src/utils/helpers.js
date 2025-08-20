export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('pt-BR');
};

export const calculateScore = (answers) => {
  const score = answers.filter(a => a.isCorrect).length;
  const total = answers.length;
  const percentage = Math.round((score / total) * 100);
  return { score, total, percentage };
};