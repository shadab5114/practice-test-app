import { WeekModule } from './types';

export const WEEK_MODULES: WeekModule[] = [
  {
    week: 1,
    title: 'Linear Algebra',
    icon: '⊞',
    color: '#6c63ff',
    subtopics: [
      { id: 'linear-algebra-fundamentals', label: 'Linear Algebra' },
      { id: 'solving-linear-equations', label: 'Solving Linear Equations' },
      { id: 'solving-linear-equations-continued', label: 'Solving Linear Equations (Continued)' },
      { id: 'distance-hyperplanes-eigenvalues', label: 'Distance, Hyperplanes, Halfspaces, Eigenvalues & Eigenvectors' },
    ],
  },
  {
    week: 2,
    title: 'Probability & Statistics',
    icon: '∑',
    color: '#22d3a5',
    subtopics: [
      { id: 'statistical-modeling', label: 'Statistical Modeling' },
      { id: 'random-variables-pmf-pdf', label: 'Random Variables & Probability Mass/Density Functions' },
      { id: 'sample-statistics', label: 'Sample Statistics' },
      { id: 'hypothesis-testing', label: 'Hypothesis Testing' },
    ],
  },
  {
    week: 3,
    title: 'Optimization',
    icon: '▽',
    color: '#f59e0b',
    subtopics: [
      { id: 'optimization-data-science', label: 'Optimization for Data Science' },
      { id: 'unconstrained-multivariate-optimization', label: 'Unconstrained Multivariate Optimization' },
      { id: 'unconstrained-multivariate-optimization-2', label: 'Unconstrained Multivariate Optimization (Continued)' },
      { id: 'gradient-descent-learning-rule', label: 'Gradient (Steepest) Descent & Learning Rule' },
    ],
  },
  {
    week: 4,
    title: 'Linear Regression (Part 1)',
    icon: '⟋',
    color: '#ec4899',
    subtopics: [
      { id: 'intro-data-science', label: 'Introduction to Data Science' },
      { id: 'solving-data-analysis-problems', label: 'Solving Data Analysis Problems – A Guided Thought Process' },
      { id: 'predictive-modelling', label: 'Predictive Modelling' },
      { id: 'linear-regression', label: 'Linear Regression' },
      { id: 'model-assessment', label: 'Model Assessment' },
    ],
  },
  {
    week: 5,
    title: 'Linear Regression (Part 2)',
    icon: '⟿',
    color: '#3b82f6',
    subtopics: [
      { id: 'diagnostics-linear-model', label: 'Diagnostics to Improve Linear Model Fit' },
      { id: 'multiple-linear-regression', label: 'Multiple Linear Regression' },
      { id: 'cross-validation', label: 'Cross Validation' },
      { id: 'classification', label: 'Classification' },
      { id: 'logistic-regression', label: 'Logistic Regression' },
    ],
  },
  {
    week: 6,
    title: 'ML Algorithms',
    icon: '◈',
    color: '#a855f7',
    subtopics: [
      { id: 'performance-measures', label: 'Performance Measures' },
      { id: 'knn', label: 'K-Nearest Neighbors (kNN)' },
      { id: 'kmeans-clustering', label: 'K-Means Clustering' },
    ],
  },
];

export function getSubtopicById(id: string): { subtopic: string; module: string } | null {
  for (const mod of WEEK_MODULES) {
    const sub = mod.subtopics.find((s) => s.id === id);
    if (sub) return { subtopic: sub.label, module: mod.title };
  }
  return null;
}
