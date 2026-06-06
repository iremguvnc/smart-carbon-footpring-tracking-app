import AsyncStorage from '@react-native-async-storage/async-storage';

export interface EmissionData {
  transport: number;
  homeEnergy: number;
  food: number;
  waste: number;
}

const STORAGE_KEY = 'emission_data';

export const saveEmission = async (
  category: keyof EmissionData,
  value: number
): Promise<void> => {
  const current = await getEmissions();
  const updated = { ...current, [category]: value };
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const getEmissions = async (): Promise<EmissionData> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data
    ? JSON.parse(data)
    : { transport: 0, homeEnergy: 0, food: 0, waste: 0 };
};

export const getTotalEmission = async (): Promise<number> => {
  const data = await getEmissions();
  return data.transport + data.homeEnergy + data.food + data.waste;
};