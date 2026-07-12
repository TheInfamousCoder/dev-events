import { cacheLife } from "next/cache";
import EventCard from "./components/EventCard";
import ExploreBtn from "./components/ExploreBtn";
import { IEvent } from "@/database";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

const page = async () => {
  "use cache";
  cacheLife("hours");
  const response = await fetch(`${BASE_URL}/api/events`);

  const { events } = await response.json();

  return (
    <section className="hero-section">
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Can't Miss
      </h1>
      <p className="text-center mt-5">
        Hackathon, Meetups, and Conferences, All in One Place
      </p>
      <ExploreBtn />
      <div className="mt-20 my-7">
        <h3>Featured Events</h3>
      </div>
      <ul className="events">
        {events &&
          events.length > 0 &&
          events?.map((event: IEvent) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
      </ul>
    </section>
  );
};

export default page;
