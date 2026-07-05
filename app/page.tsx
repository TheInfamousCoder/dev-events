import { events } from "@/lib/constants";
import EventCard from "./components/EventCard";
import ExploreBtn from "./components/ExploreBtn";

const page = () => {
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
        {events?.map((event) => (
          <li key={event.title}>
            <EventCard {...event} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default page;
