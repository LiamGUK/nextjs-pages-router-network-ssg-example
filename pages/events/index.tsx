import { useRouter } from "next/router";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import EventList from "@/components/events/EventList";
import EventsSearch from "@/components/events/EventsSearch";
import { getAllEvents } from "@/helpers/api-util";
// import { getAllEvents } from "@/dummy-data";
import type { EventData } from "@/models/events.model";

interface StaticData {
  events: EventData[];
}

function EventsPage(props: InferGetStaticPropsType<typeof getStaticProps>) {
  const router = useRouter();
  // const events = getAllEvents();
  const { events } = props;

  function findEventsHandler(year: string, month: string) {
    // path to navigate to needs to have min two path values after /events/ in order for Next.js to render page component under [...slug].tsx - otherwise would render component under [eventId].tsx
    const path = `/events/${year}/${month}`;

    router.push(path);
  }

  return (
    <>
      <EventsSearch onSearch={findEventsHandler} />
      <EventList items={events} />
    </>
  );
}

export const getStaticProps: GetStaticProps<StaticData> = async function () {
  const events = await getAllEvents();

  return {
    props: {
      events: events,
    },
    revalidate: 60, // Will regenerate the page after every 60 seconds for each page request
  };
};

export default EventsPage;
