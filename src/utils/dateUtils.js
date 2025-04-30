// src/utils/dateUtils.js
/**
 * Formata uma data para exibição
 * @param {Date} date - Data para formatar
 * @param {Object} options - Opções de formatação
 * @returns {string} Data formatada
 */
export const formatDate = (date, options = {}) => {
  const defaultOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  
  const finalOptions = { ...defaultOptions, ...options };
  return new Date(date).toLocaleDateString('pt-BR', finalOptions);
};

/**
 * Verifica se uma data já passou
 * @param {Date} date - Data para verificar
 * @returns {boolean} true se a data já passou, false caso contrário
 */
export const isPastDate = (date) => {
  return new Date(date) < new Date();
};

/**
 * Formata uma data em formato relativo (hoje, ontem, amanhã, etc)
 * @param {Date} date - Data para formatar
 * @returns {string} Data formatada
 */
export const formatRelativeDate = (date) => {
  const hoje = new Date();
  const dataAlvo = new Date(date);
  
  // Remover informações de hora para comparação apenas de datas
  hoje.setHours(0, 0, 0, 0);
  dataAlvo.setHours(0, 0, 0, 0);
  
  const diferenca = dataAlvo.getTime() - hoje.getTime();
  const diasDiferenca = diferenca / (1000 * 60 * 60 * 24);
  
  if (diasDiferenca === 0) return 'Hoje';
  if (diasDiferenca === 1) return 'Amanhã';
  if (diasDiferenca === -1) return 'Ontem';
  
  if (diasDiferenca > 0 && diasDiferenca < 7) {
    return `Em ${Math.floor(diasDiferenca)} dias`;
  }
  
  return formatDate(date, { hour: undefined, minute: undefined });
};
