import type { House } from "../constants/houses";
import type { Character } from "./Character";

export interface FacultyChartData {
  house: House;
  count: number;
  color: string;
}

export interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: FacultyChartData }>;
  label?: string;
}

export type AggregateDataFunction = (characters: Character[]) => FacultyChartData[];