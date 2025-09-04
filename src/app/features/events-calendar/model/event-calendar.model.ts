// event-calendar.model.ts
export interface EventDto {
  id: number;
  slug: string;
  titleAr: string;
  titleEn: string;
  typeAr: string;
  typeEn: string;
  descriptionAr: string;
  descriptionEn: string;
  externalLink: string | null;
  locationAr: string | null;
  locationEn: string | null;
  status: number;
  creationDate: string; // ISO string
  startDate: string; // ISO string
  endDate: string; // ISO string
  mainImage: string | { fileUrl: string } | null | any;
  eventLiveStatus: number;
}

export interface PaginatedEvents {
  hasNext: boolean;
  hasPrevious: boolean;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  items: EventDto[];
}

export interface EventsResponse {
  events: PaginatedEvents;
  totalCount: number;
  draftCount: number;
  publishedCount: number;
  upcomingCount: number;
  onGoingCount: number;
  completedCount: number;
}
