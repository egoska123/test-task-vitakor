import axios from 'axios';
import type { Character } from '../types/Character';

const API_BASE_URL = 'https://hp-api.onrender.com/api';

export const fetchAllCharacters = async (): Promise<Character[]> => {
  try {
    const response = await axios.get<Character[]>(`${API_BASE_URL}/characters`);
    return response.data;
  } catch (error) {
    console.error('Error fetching characters:', error);
    throw new Error('Failed to fetch data from Harry Potter API');
  }
};