import EventItem from "./EventItem";
import type { EventData } from "@/models/events.model";
import styles from "./EventList.module.css";

interface EventListProps {
  items: EventData[];
}

function EventList(props: EventListProps) {
  const { items } = props;

  return (
    <ul className={styles.list}>
      {items.map((event) => (
        <EventItem key={event.id} {...event} />
      ))}
    </ul>
  );
}

export default EventList;
