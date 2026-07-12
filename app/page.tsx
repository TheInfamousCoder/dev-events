import EventCard from "./components/EventCard";
import ExploreBtn from "./components/ExploreBtn";
import { Event, type IEvent } from "@/database";
import connectToDatabase from "@/lib/mongodb";
import { Suspense } from "react";

const EventsSkeleton = () => (
  <section className="hero-section">
    <p className="text-center text-sm opacity-70">Loading events...</p>
  </section>
);

const FeaturedEvents = async () => {
  await connectToDatabase();
  const events = await Event.find().sort({ createdAt: -1 }).lean();

  return (
    <section className="hero-section">
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Can&apos;t Miss
      </h1>
      <p className="text-center mt-5">
        Hackathon, Meetups, and Conferences, All in One Place
      </p>
      <ExploreBtn />
      <div className="mt-20 my-7">
        <h3>Featured Events</h3>
      </div>
      <ul className="events">
        {events?.map((event: IEvent) => (
          <li key={event.slug}>
            <EventCard {...event} />
          </li>
        ))}
      </ul>
    </section>
  );
};

const page = () => {
  return (
    <Suspense fallback={<EventsSkeleton />}>
      <FeaturedEvents />
    </Suspense>
  );
};

export default page;
