import recommendationService from './recommendation.service';
import mockProducts from '../mocks/mockProducts';

describe('recommendationService', () => {
  describe('Integração - getRecommendations', () => {
    test('Retorna recomendação correta para SingleProduct com base nas preferências selecionadas', () => {
      const formData = {
        selectedPreferences: ['Integração com chatbots'],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Retorna recomendações corretas para MultipleProducts com base nas preferências selecionadas', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(2);
      expect(recommendations.map((product) => product.name)).toEqual([
        'RD Station CRM',
        'RD Station Marketing',
      ]);
    });

    test('Retorna apenas um produto para SingleProduct com mais de um produto de match', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Retorna o último match em caso de empate para SingleProduct', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing', 'Integração com chatbots'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });
  });

  describe('validateInput', () => {
    test('retorna false quando products está vazio', () => {
      const formData = { selectedPreferences: ['test'] };
      const result = recommendationService.validateInput(formData, []);
      expect(result).toBe(false);
    });

    test('retorna false quando nenhuma preferência ou feature é selecionada', () => {
      const formData = { selectedPreferences: [], selectedFeatures: [] };
      const result = recommendationService.validateInput(formData, mockProducts);
      expect(result).toBe(false);
    });

    test('retorna true quando há preferências selecionadas', () => {
      const formData = { selectedPreferences: ['Automação de marketing'] };
      const result = recommendationService.validateInput(formData, mockProducts);
      expect(result).toBe(true);
    });

    test('retorna true quando há features selecionadas', () => {
      const formData = { selectedFeatures: ['Chat ao vivo e mensagens automatizadas'] };
      const result = recommendationService.validateInput(formData, mockProducts);
      expect(result).toBe(true);
    });
  });

  describe('scoreProducts', () => {
    test('calcula score correto com preferências', () => {
      const products = [mockProducts[1]]; // RD Station Marketing
      const prefs = ['Automação de marketing'];
      const features = [];

      const scored = recommendationService.scoreProducts(
        products,
        prefs,
        features
      );

      expect(scored[0].score).toBe(2); // 1 pref * 2 peso
      expect(scored[0].matchedPreferences).toBe(1);
      expect(scored[0].matchedFeatures).toBe(0);
    });

    test('calcula score correto com features', () => {
      const products = [mockProducts[1]]; // RD Station Marketing
      const prefs = [];
      const features = ['Análise de retorno sobre investimento (ROI) de campanhas'];

      const scored = recommendationService.scoreProducts(
        products,
        prefs,
        features
      );

      expect(scored[0].score).toBe(1); // 1 feature * 1 peso
      expect(scored[0].matchedFeatures).toBe(1);
    });

    test('calcula score correto com ambas preferências e features', () => {
      const products = [mockProducts[0]]; // RD Station CRM
      const prefs = ['Integração fácil com ferramentas de e-mail'];
      const features = ['Gestão de leads e oportunidades'];

      const scored = recommendationService.scoreProducts(
        products,
        prefs,
        features
      );

      expect(scored[0].score).toBe(3); // 1 pref * 2 + 1 feature * 1
    });

    test('suporta configuração customizada de pesos', () => {
      const products = [mockProducts[1]];
      const prefs = ['Automação de marketing'];
      const features = [];
      const customConfig = { preferenceWeight: 5, featureWeight: 1 };

      const scored = recommendationService.scoreProducts(
        products,
        prefs,
        features,
        customConfig
      );

      expect(scored[0].score).toBe(5); // 1 pref * 5 peso customizado
    });

    test('preserva originalIndex para cada produto', () => {
      const scored = recommendationService.scoreProducts(
        mockProducts,
        [],
        []
      );

      expect(scored[0].originalIndex).toBe(0);
      expect(scored[1].originalIndex).toBe(1);
      expect(scored[3].originalIndex).toBe(3);
    });
  });

  describe('filterByScore', () => {
    test('filtra produtos com score > 0', () => {
      const productsWithScore = [
        { id: 1, score: 0, name: 'Product A' },
        { id: 2, score: 2, name: 'Product B' },
        { id: 3, score: 0, name: 'Product C' },
      ];

      const filtered = recommendationService.filterByScore(productsWithScore);
      expect(filtered).toHaveLength(1);
      expect(filtered[0].id).toBe(2);
    });

    test('filtra com minScore customizado', () => {
      const productsWithScore = [
        { id: 1, score: 1, name: 'Product A' },
        { id: 2, score: 3, name: 'Product B' },
        { id: 3, score: 5, name: 'Product C' },
      ];

      const filtered = recommendationService.filterByScore(productsWithScore, 2);
      expect(filtered).toHaveLength(2);
      expect(filtered.map((p) => p.id)).toEqual([2, 3]);
    });

    test('retorna array vazio quando nenhum produto passa no filtro', () => {
      const productsWithScore = [
        { id: 1, score: 0 },
        { id: 2, score: 0 },
      ];

      const filtered = recommendationService.filterByScore(productsWithScore);
      expect(filtered).toHaveLength(0);
    });
  });

  describe('sortByRelevance', () => {
    test('ordena por score decrescente', () => {
      const products = [
        { id: 1, score: 2, originalIndex: 0 },
        { id: 2, score: 5, originalIndex: 1 },
        { id: 3, score: 3, originalIndex: 2 },
      ];

      const sorted = recommendationService.sortByRelevance(products);
      expect(sorted.map((p) => p.score)).toEqual([5, 3, 2]);
    });

    test('em caso de empate de score, prioriza maior originalIndex', () => {
      const products = [
        { id: 1, score: 2, originalIndex: 1 },
        { id: 2, score: 2, originalIndex: 0 },
        { id: 3, score: 2, originalIndex: 3 },
      ];

      const sorted = recommendationService.sortByRelevance(products);
      expect(sorted.map((p) => p.originalIndex)).toEqual([3, 1, 0]);
    });

    test('mantém ordem em scores decrescentes com desempate', () => {
      const products = [
        { id: 1, score: 5, originalIndex: 0 },
        { id: 2, score: 3, originalIndex: 3 },
        { id: 3, score: 3, originalIndex: 1 },
        { id: 4, score: 1, originalIndex: 2 },
      ];

      const sorted = recommendationService.sortByRelevance(products);
      expect(sorted.map((p) => p.id)).toEqual([1, 2, 3, 4]);
    });
  });

  describe('applyRecommendationType', () => {
    test('retorna apenas 1 produto para SingleProduct', () => {
      const products = [
        { id: 1, name: 'Product A' },
        { id: 2, name: 'Product B' },
      ];

      const result = recommendationService.applyRecommendationType(
        products,
        'SingleProduct'
      );

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe(1);
    });

    test('retorna array vazio para SingleProduct quando não há produtos', () => {
      const result = recommendationService.applyRecommendationType(
        [],
        'SingleProduct'
      );

      expect(result).toHaveLength(0);
    });

    test('retorna todos os produtos para MultipleProducts', () => {
      const products = [
        { id: 1, name: 'Product A' },
        { id: 2, name: 'Product B' },
      ];

      const result = recommendationService.applyRecommendationType(
        products,
        'MultipleProducts'
      );

      expect(result).toHaveLength(2);
    });

    test('retorna todos quando tipo padrão é MultipleProducts', () => {
      const products = [
        { id: 1, name: 'Product A' },
        { id: 2, name: 'Product B' },
      ];

      const result = recommendationService.applyRecommendationType(products);
      expect(result).toHaveLength(2);
    });
  });

  describe('scoringConfig', () => {
    test('exporta configuração padrão com pesos', () => {
      expect(recommendationService.scoringConfig).toEqual({
        preferenceWeight: 2,
        featureWeight: 1,
      });
    });
  });

  describe('Integração Avançada - Pipeline Customizado', () => {
    test('pipeline com pesos diferentes', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: ['Rastreamento de comportamento do usuário'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const customConfig = {
        preferenceWeight: 3,
        featureWeight: 2,
      };

      const result = recommendationService.getRecommendations(
        formData,
        mockProducts,
        customConfig
      );

      expect(result.length).toBeGreaterThan(0);
      expect(result[0].name).toBe('RD Station Marketing');
    });

    test('usando funções modulares separadamente', () => {
      const prefs = ['Automação de marketing'];
      const features = ['Rastreamento de comportamento do usuário'];

      const scored = recommendationService.scoreProducts(
        mockProducts,
        prefs,
        features
      );
      const filtered = recommendationService.filterByScore(scored);
      const sorted = recommendationService.sortByRelevance(filtered);
      const result = recommendationService.applyRecommendationType(
        sorted,
        'SingleProduct'
      );

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('RD Station Marketing');
    });
  });
});
