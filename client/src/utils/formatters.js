export const formatFCFA = (value) => `${Number(value || 0).toLocaleString('fr-FR')} FCFA`;

export const formatDate = (value) =>
  new Date(value).toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
