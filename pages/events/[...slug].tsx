/**
 * Dynamic slug path page - will render component here as long as there is more than one slug value in URL path
 *    i.e. events/page/something
 *
 *    events/page - would render the file marked [eventId].tsx
 */

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import useSWR from "swr";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import EventList from "@/components/events/EventList";
import ResultsTitle from "@/components/events/ResultsTitle";
import Button from "@/components/UI/Button";
import ErrorAlert from "@/components/UI/ErrorAlert";
import { getFilteredEvents } from "@/helpers/api-util";
import type { EventData } from "@/models/events.model";

interface ServerData {
  filteredEvent: EventData[];
  hasError: boolean;
  date: {
    year: number;
    month: number;
  };
}

function FilteredEventsPage(
  props: InferGetServerSidePropsType<typeof getServerSideProps>,
) {
  const [loadedEvents, setLoadedEvents] = useState<EventData[]>([]);

  const { date } = props;

  const router = useRouter();

  const filteredData = router.query.slug as string[];

  // Fetching data on the client side with SWR - alternative to instead of using getServerSideProps - ONLY USE ONE OR THE OTHER AND NOT BOTH
  // https://swr.vercel.app/docs/getting-started
  const { data, error } = useSWR(
    "https://nextjs-testing-731aa-default-rtdb.firebaseio.com/events.json",
  );

  useEffect(
    function () {
      if (data) {
        const events = [];

        for (const key in data) {
          events.push({
            id: key,
            ...data[key],
          });
        }

        setLoadedEvents(events);
        // return events;
      }
    },
    [data],
  );

  if (!loadedEvents) {
    return <p className="center">Loading...</p>;
  }

  const filteredYear = filteredData[0];
  const filteredMonth = filteredData[1];

  const numYear = +filteredYear;
  const numMonth = +filteredMonth;

  if (
    isNaN(numYear) ||
    isNaN(numMonth) ||
    numYear > 2030 ||
    numYear < 2021 ||
    numMonth < 1 ||
    numMonth > 12 ||
    error
  ) {
    return (
      <>
        <ErrorAlert>
          <p className="center">Invalid Date values!</p>
        </ErrorAlert>
        <div className="center">
          <Button link="/events">Show All Events</Button>
        </div>
      </>
    );
  }

  const filteredEvents = loadedEvents.filter((event) => {
    const eventDate = new Date(event.date);
    return (
      eventDate.getFullYear() === numYear &&
      eventDate.getMonth() === numMonth - 1
    );
  });

  // const filteredEvents = props.filteredEvent;

  if (!filteredEvents || !filteredEvents.length) {
    return (
      <>
        <ErrorAlert>
          <p className="center">No events found for the selected dates!</p>
        </ErrorAlert>
        <div className="center">
          <Button link="/events">Show All Events</Button>
        </div>
      </>
    );
  }

  const eventDate = new Date(date.year, date.month - 1);

  return (
    <div>
      <ResultsTitle date={eventDate} />
      <EventList items={filteredEvents} />
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<ServerData> =
  async function (context) {
    const { params } = context;

    const filteredData = params?.slug as string[];

    if (!filteredData || !Array.isArray(filteredData)) {
      return {
        notFound: true, // Next.js will output and render the 404 page if no param slug detected in page request or an invalid value is used.
      };
    }

    const filteredYear = filteredData[0];
    const filteredMonth = filteredData[1];

    const numYear = +filteredYear;
    const numMonth = +filteredMonth;

    const eventDates = {
      year: numYear,
      month: numMonth,
    };

    if (
      isNaN(numYear) ||
      isNaN(numMonth) ||
      numYear > 2030 ||
      numYear < 2021 ||
      numMonth < 1 ||
      numMonth > 12
    ) {
      return {
        props: {
          filteredEvent: [],
          date: eventDates,
          hasError: true, // Indicates to output the ErrorAlert Component
        },
        // notFound: true, // Next.js will output and render the 404 page if no param slug detected in page request or an invalid value is used.
        // redirect: {
        //   destination: '/error-page' // Alternative to 404 page output is to re-direct to another page with error feedback if one exists in project
        // }
      };
    }

    const filteredEvents = await getFilteredEvents(eventDates);

    return {
      props: {
        filteredEvent: filteredEvents,
        date: eventDates,
        hasError: false,
      },
    };
  };

export default FilteredEventsPage;
