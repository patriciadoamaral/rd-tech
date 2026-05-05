// recommendation.service.js

/**
 * Configuração padrão de pesos para cálculo de score
 */
const scoringConfig = {
  preferenceWeight: 2,
  featureWeight: 1,
};

/**
 * Valida entrada de dados
 */
const validateInput = (formData, products) => {
  if (!products || products.length === 0) {
    return false;
  }

  const { selectedPreferences = [], selectedFeatures = [] } = formData;
  return selectedPreferences.length > 0 || selectedFeatures.length > 0;
};

/**
 * Calcula score de relevância para cada produto
 * @param {Array} products - Lista de produtos
 * @param {Array} selectedPreferences - Preferências selecionadas
 * @param {Array} selectedFeatures - Features selecionadas
 * @param {Object} config - Configuração de pesos (opcional)
 * @returns {Array} Produtos com score calculado
 */
const scoreProducts = (
  products,
  selectedPreferences,
  selectedFeatures,
  config = scoringConfig
) => {
  return products.map((product, index) => {
    let score = 0;

    const matchedPreferences = selectedPreferences.filter((pref) =>
      product.preferences.includes(pref)
    ).length;
    score += matchedPreferences * config.preferenceWeight;

    const matchedFeatures = selectedFeatures.filter((feature) =>
      product.features.includes(feature)
    ).length;
    score += matchedFeatures * config.featureWeight;

    return {
      ...product,
      score,
      matchedPreferences,
      matchedFeatures,
      originalIndex: index,
    };
  });
};

/**
 * Filtra produtos com score maior que minScore
 * @param {Array} products - Produtos com score
 * @param {Number} minScore - Score mínimo (padrão: 0)
 * @returns {Array} Produtos filtrados
 */
const filterByScore = (products, minScore = 0) => {
  return products.filter((product) => product.score > minScore);
};

/**
 * Ordena produtos por score (decrescente) e desempata pelo índice original
 * @param {Array} products - Produtos a ordenar
 * @returns {Array} Produtos ordenados
 */
const sortByRelevance = (products) => {
  return products.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return b.originalIndex - a.originalIndex;
  });
};

/**
 * Aplica lógica do tipo de recomendação
 * @param {Array} products - Produtos recomendados
 * @param {String} recommendationType - Tipo: "SingleProduct" ou "MultipleProducts"
 * @returns {Array} Produtos após aplicar tipo de recomendação
 */
const applyRecommendationType = (
  products,
  recommendationType = 'MultipleProducts'
) => {
  if (recommendationType === 'SingleProduct') {
    return products.length > 0 ? [products[0]] : [];
  }
  return products;
};

/**
 * Orquestrador principal: executa pipeline de recomendação
 * @param {Object} formData - Dados do formulário com preferências selecionadas
 * @param {Array} products - Lista de produtos para recomendar
 * @param {Object} customConfig - Configuração customizada de pesos (opcional)
 * @returns {Array} Produtos recomendados ordenados por relevância
 */
const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [] },
  products,
  customConfig = scoringConfig
) => {
  // Validar entrada
  if (!validateInput(formData, products)) {
    return [];
  }

  const {
    selectedPreferences = [],
    selectedFeatures = [],
    selectedRecommendationType = 'MultipleProducts',
  } = formData;

  // Pipeline: Score → Filter → Sort → Apply Type
  const scored = scoreProducts(
    products,
    selectedPreferences,
    selectedFeatures,
    customConfig
  );
  const filtered = filterByScore(scored);
  const sorted = sortByRelevance(filtered);
  const recommended = applyRecommendationType(sorted, selectedRecommendationType);

  return recommended;
};

/**
 * Serviço de recomendações com funções modulares
 */
const recommendationService = {
  getRecommendations,
  scoreProducts,
  filterByScore,
  sortByRelevance,
  applyRecommendationType,
  validateInput,
  scoringConfig,
};

export default recommendationService;
