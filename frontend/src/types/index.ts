export interface WorkType {
  id: number;
  name: string;
}

export interface WorkEntry {
  id: number;
  date: string;
  work_type_id: number;
  work_type?: WorkType;
  volume: number;
  unit: string;
  worker_name: string;
}
