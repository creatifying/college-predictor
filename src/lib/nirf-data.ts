import nirfDataRaw from "@/data/nirf_data.json";

interface NirfRanking {
  year: number;
  rank: number | string;
  score: number | null;
  pdf_url: string;
}

interface NirfPlacement {
  program_duration: number;
  ranking_year: number;
  placement_year: string;
  total_graduated: number;
  placed_students: number;
  median_salary_num: number;
  median_salary: string;
}

interface NirfInstituteData {
  institute_code: number;
  predictor_name: string;
  nirf_name: string;
  city: string;
  state: string;
  rankings: NirfRanking[];
  placements: NirfPlacement[];
}

export const NIRF_DATA = nirfDataRaw as Record<string, NirfInstituteData>;

