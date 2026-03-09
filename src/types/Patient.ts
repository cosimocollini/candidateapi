export interface Parameter {
  id: number;
  name: string;
  value: string;
  alarm: boolean;
}

export interface Patient {
  id: number;
  familyName: string;
  givenName: string;
  birthDate: string;
  sex: string;
  parameters: Parameter[];
}

export type SortOrder = 'asc' | 'desc';
export type SortField = keyof Omit<Patient, 'parameters'>;
