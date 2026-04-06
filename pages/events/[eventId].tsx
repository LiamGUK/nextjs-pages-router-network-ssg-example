import type {
  InferGetStaticPropsType,
  GetStaticProps,
  GetStaticPaths,
} from "next";
import EventSummary from "@/components/event-detail/EventSummary";
import EventLogistics from "@/components/event-detail/EventLogistics";
import EventContent from "@/components/event-detail/EventContent";
import ErrorAlert from "@/components/UI/ErrorAlert";
import { EventData } from "@/models/events.model";
import { getEventById, getFeaturedEvents } from "@/helpers/api-util";

interface StaticData {
  selectedEvent: EventData;
}

function EventDetail(props: InferGetStaticPropsType<typeof getStaticProps>) {
  // const router = useRouter();
  // const id = router.query.eventId as string;

  const event = props.selectedEvent;

  if (!event) {
    return (
      <>
        <ErrorAlert>
          <p>No Event Found!</p>
        </ErrorAlert>
      </>
    );
  }

  return (
    <>
      <EventSummary title={event.title} />
      <EventLogistics
        date={event.date}
        address={event.location}
        image={event.image}
        imageAlt={event.title}
      />
      <EventContent>
        <p>{event.description}</p>
      </EventContent>
    </>
  );
}

export const getStaticProps: GetStaticProps<StaticData> = async function (
  context,
) {
  const eventId = context.params?.eventId as string;

  const event = (await getEventById(eventId)) as EventData;

  return {
    props: {
      selectedEvent: event,
    },
    revalidate: 30, // will regenerate a new page after every 30 seconds
  };
};

// getStaticPaths required for dynamic page routes to tell Next.js which parameter values can be pre-generated on the server before the page loads.
export const getStaticPaths: GetStaticPaths = async function () {
  const events = await getFeaturedEvents();

  const routePaths = events.map((event) => ({ params: { eventId: event.id } }));

  return {
    paths: routePaths,
    // fallback key is also required in returned object - lets Next.js know there could be other possible paths that can load a page
    fallback: true, // defined all possible id values for paths, if attempting to load an invalid id Next.js will render a 404 page
  };
};

export default EventDetail;
