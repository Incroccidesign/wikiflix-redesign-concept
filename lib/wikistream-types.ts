export type WikiStreamApiResponse<Data> = {
  status: string;
  data: Data;
  total_candidates?: number;
};

export type WikiStreamFile = {
  property: number;
  key: string;
  is_trailer?: number | boolean;
  minutes?: number | null;
};

export type WikiStreamSectionSummary = {
  property: number;
  section_q: number;
  cnt?: number;
  label?: string;
};

export type WikiStreamSectionEntry = {
  q: number;
  title: string;
  prop: number;
  total: number;
  entries: WikiStreamRankedEntry[];
};

export type WikiStreamRankedEntry = {
  q: number;
  title: string;
  available: number;
  year?: number | null;
  minutes?: number | null;
  image?: string | null;
  sites: number;
  ts?: string;
  ts_added?: string;
  is_silent?: number;
  files?: WikiStreamFile[] | null;
};

export type WikiStreamPerson = {
  q: number;
  label?: string;
  gender?: string;
  image?: string | null;
};

export type WikiStreamEntry = WikiStreamRankedEntry & {
  entry_files?: WikiStreamFile[] | null;
  sections?: WikiStreamSectionEntry[];
  people?: Record<string, Record<string, WikiStreamPerson>>;
  on_user_item_list?: boolean;
};

export type WikiStreamYearStats = Record<string, Array<{ year: number; cnt: number }>>;

export type WikiStreamMainPageData = {
  status: string;
  sections: Array<{
    title?: string;
    title_key?: string;
    q?: number;
    prop?: number;
    total?: number;
    entries: WikiStreamRankedEntry[];
  }>;
  years?: WikiStreamYearStats;
  entry_total?: number;
  person_total?: number;
  section_total?: number;
  misc?: {
    toolname?: string;
    help_page?: string;
    performer_prop?: string;
    associated_people_props?: number[];
    missing_icon?: string;
  };
};

export type WikiStreamCandidateItem = {
  q: number;
  title: string;
  year?: number | null;
  minutes?: number | null;
  sites: number;
  ia_results?: number | null;
  commons_results?: number | null;
};
