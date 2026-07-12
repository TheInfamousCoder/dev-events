import BookEvent from "@/app/components/BookEvent";
import EventCard from "@/app/components/EventCard";
import { Event, type IEvent } from "@/database";
import { getSimilarEventsBySlug } from "@/lib/actions/event.actions";
import connectToDatabase from "@/lib/mongodb";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";

const EventDetailItem = ({
  icon,
  alt,
  label,
}: {
  icon: string;
  alt: string;
  label: string;
}) => {
  return (
    <div className="flex-row-gap-2 items-center">
      <Image src={icon} alt={alt} width={17} height={17} />
      <p>{label}</p>
    </div>
  );
};

const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
  <div className="agenda">
    <h2>Agenda</h2>
    <ul>
      {agendaItems?.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-row gap-1.5 flex-wrap">
    {tags.map((tag) => (
      <div className="pill" key={tag}>
        {tag}
      </div>
    ))}
  </div>
);

const EventDetailsSkeleton = () => (
  <section id="event" className="my-12 px-3">
    <p className="text-center text-sm opacity-70">Loading event details...</p>
  </section>
);

const EventDetails = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  await connectToDatabase();
  const event = await Event.findOne({ slug }).lean();

  if (!event?.description) return notFound();

  const {
    _id,
    description,
    image,
    overview,
    date,
    time,
    location,
    mode,
    agenda,
    audience,
    tags,
    organizer,
  } = event;

  const bookings = 17;
  const similarEvents: IEvent[] = await getSimilarEventsBySlug(slug);

  return (
    <section id="event" className="my-12 px-3">
      <div className="header">
        <h1>Event Description</h1>
        <p className="mt-2">{description}</p>
      </div>
      <div className="details">
        <div className="content">
          <Image
            src={image}
            alt="Event Banner"
            width={800}
            height={800}
            className="banner"
          />
          <div className="flex-col-gap-2">
            <h2>Overview</h2>
            <p>{overview}</p>
          </div>
          <div className="flex-col-gap-2">
            <h2>Event Details</h2>
            <EventDetailItem
              icon="/icons/calendar.svg"
              alt="calendar"
              label={date}
            />
            <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time} />
            <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location} />
            <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
            <EventDetailItem
              icon="/icons/audience.svg"
              alt="audience"
              label={audience}
            />
          </div>
          <EventAgenda agendaItems={agenda} />
          <div className="flex-col-gap-2">
            <h2>About the Organizer</h2>
            <p>{organizer}</p>
          </div>
          <EventTags tags={tags} />
        </div>
        <aside className="booking">
          <div className="signup-card">
            <h2>Book Your Spot</h2>
            {bookings > 0 ? (
              <p className="text-sm">
                Join the <strong>{bookings}</strong> people who have already
                booked their spot.
              </p>
            ) : (
              <p className="text-sm">Be the first person to book the spot!</p>
            )}
            <BookEvent eventId={String(_id)} slug={slug} />
          </div>
        </aside>
      </div>

      <div className="flex w-full flex-col gap-4 pt-20">
        <h2>Similar Events</h2>
        <div className="events">
          {similarEvents.length > 0 ? (
            similarEvents.map((similarEvent: IEvent) => (
              <EventCard key={similarEvent.slug} {...similarEvent} />
            ))
          ) : (
            <p>No similar events currently</p>
          )}
        </div>
      </div>
    </section>
  );
};

const EventPage = ({ params }: { params: Promise<{ slug: string }> }) => {
  return (
    <Suspense fallback={<EventDetailsSkeleton />}>
      <EventDetails params={params} />
    </Suspense>
  );
};

export default EventPage;
