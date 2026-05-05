import React from 'react';

function RecommendationList({ recommendations }) {
  return (
    <div className="w-full max-w-lg mx-auto bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-gray-100">Lista de Recomendações:</h2>

      {recommendations.length === 0 && (
        <p className="text-gray-700 dark:text-gray-300">Nenhuma recomendação encontrada.</p>
      )}

      <ul>
        {recommendations.map((recommendation, index) => (
          <li key={index} className="mb-2 text-gray-900 dark:text-gray-100">
            {recommendation.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecommendationList;
