export interface ScheduleItem {
  time: string;
  event: string;
  description: string;
}

export interface Story {
  title: string;
  content: string;
}

export interface WeddingData {
  groomName: string;
  brideName: string;
  weddingDate: string;
  venue: string;
  story: Story;
  schedule: ScheduleItem[];
}
