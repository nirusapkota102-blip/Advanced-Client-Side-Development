import type { FitnessClass } from '../types/fitnessClass';

const DATA_URL = `${import.meta.env.BASE_URL}data/classes.json`;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getClasses(): Promise<FitnessClass[]> {
  await delay(500);

  const response = await fetch(DATA_URL);

  if (!response.ok) {
    throw new Error('Could not load classes. Please try again.');
  }

  return response.json();
}
