export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Conf 2026",
    image: "/images/event1.png",
    slug: "react-conf-2026",
    location: "Henderson, NV",
    date: "May 15–16, 2026",
    time: "9:00 AM – 6:00 PM",
  },
  {
    title: "JSNation 2026",
    image: "/images/event2.png",
    slug: "jsnation-2026",
    location: "Amsterdam, Netherlands",
    date: "June 12–16, 2026",
    time: "10:00 AM – 5:00 PM",
  },
  {
    title: "AWS re:Invent 2026",
    image: "/images/event3.png",
    slug: "aws-reinvent-2026",
    location: "Las Vegas, NV",
    date: "Nov 30 – Dec 4, 2026",
    time: "8:00 AM – 7:00 PM",
  },
  {
    title: "GitHub Universe 2026",
    image: "/images/event4.png",
    slug: "github-universe-2026",
    location: "San Francisco, CA",
    date: "Oct 28–29, 2026",
    time: "9:00 AM – 6:00 PM",
  },
  {
    title: "Google I/O 2026",
    image: "/images/event5.png",
    slug: "google-io-2026",
    location: "Mountain View, CA",
    date: "May 20–21, 2026",
    time: "10:00 AM – 5:00 PM",
  },
  {
    title: "DevOpsDays London 2026",
    image: "/images/event6.png",
    slug: "devopsdays-london-2026",
    location: "London, UK",
    date: "June 18–19, 2026",
    time: "9:30 AM – 5:30 PM",
  },
];
