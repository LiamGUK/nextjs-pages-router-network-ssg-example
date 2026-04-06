/**
 *
 * Root page of app - renders component under path '/'
 */
import type { InferGetStaticPropsType, GetStaticProps } from "next";
import EventList from "@/components/events/EventList";
import { EventData } from "@/models/events.model";
import { getFeaturedEvents } from "@/helpers/api-util";

interface StaticData {
  featuredEvents: EventData[];
}

function HomePage(props: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <div>
      <EventList items={props.featuredEvents} />
    </div>
  );
}

// Use getStaticProps to load data and feed to Homepage Component as data unlikely to change and will be made readily available before page loads.
export const getStaticProps: GetStaticProps<StaticData> = async function () {
  // Makes network request to Firebase Database to load data on the server and serve to component as props
  const featuredEvents = await getFeaturedEvents();

  return {
    props: {
      featuredEvents,
    },
    revalidate: 1800, // will re-generate a new page after every 30 mins
  };
};

export default HomePage;
