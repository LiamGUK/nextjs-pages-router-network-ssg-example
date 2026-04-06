export interface EventData {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  image: string;
  isFeatured: boolean;
}

type FilteredData = Omit<EventData, "id">;

export interface FirebaseData {
  [key: string]: FilteredData;
}
