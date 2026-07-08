import mongoose, { HydratedDocument, Model, Schema } from "mongoose";

export interface IEvent {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type EventDocument = HydratedDocument<IEvent>;

export type EventModel = Model<IEvent>;

const REQUIRED_STRING_FIELDS = [
  "title",
  "description",
  "overview",
  "image",
  "venue",
  "location",
  "date",
  "time",
  "mode",
  "audience",
  "organizer",
] as const satisfies ReadonlyArray<keyof IEvent>;

const REQUIRED_ARRAY_FIELDS = [
  "agenda",
  "tags",
] as const satisfies ReadonlyArray<keyof IEvent>;

/** URL-friendly slug from title: lowercase, hyphen-separated, no special chars */
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Parse date string → ISO date (YYYY-MM-DD); throws on invalid input */
function normalizeDateToISO(dateStr: string): string {
  const parsed = new Date(dateStr);

  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid date format: "${dateStr}"`);
  }
  git;
  return parsed.toISOString().split("T")[0];
}

/** Parse single time token → 24-hour HH:mm */
function parseTimeTo24h(time: string): string {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);

  if (!match) {
    throw new Error(`Invalid time format: "${time}"`);
  }

  let hours = Number.parseInt(match[1], 10);
  const minutes = match[2];
  const period = match[3]?.toUpperCase();

  if (period === "PM" && hours !== 12) {
    hours += 12;
  }

  if (period === "AM" && hours === 12) {
    hours = 0;
  }

  return `${String(hours).padStart(2, "0")}:${minutes}`;
}

/** Normalize time range or single time → consistent 24-hour format */
function normalizeTime(timeStr: string): string {
  const trimmed = timeStr.trim();
  const rangeMatch = trimmed.match(/^(.+?)\s*[–-]\s*(.+)$/);

  if (rangeMatch) {
    return `${parseTimeTo24h(rangeMatch[1])} – ${parseTimeTo24h(rangeMatch[2])}`;
  }

  return parseTimeTo24h(trimmed);
}

const eventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    mode: { type: String, required: true, trim: true },
    audience: { type: String, required: true, trim: true },
    agenda: { type: [String], required: true },
    organizer: { type: String, required: true, trim: true },
    tags: { type: [String], required: true },
  },
  {
    timestamps: true,
    strict: "throw",
  },
);

eventSchema.index({ slug: 1 }, { unique: true });

eventSchema.pre("save", function () {
  // Trim + reject empty required string fields
  for (const field of REQUIRED_STRING_FIELDS) {
    const value = this[field];

    if (typeof value !== "string" || value.trim().length === 0) {
      throw new Error(`${field} is required and cannot be empty`);
    }

    this[field] = value.trim();
  }

  // Validate non-empty agenda/tags arrays
  for (const field of REQUIRED_ARRAY_FIELDS) {
    const value = this[field];

    if (
      !Array.isArray(value) ||
      value.length === 0 ||
      value.some((item) => typeof item !== "string" || item.trim().length === 0)
    ) {
      throw new Error(
        `${field} must be a non-empty array of non-empty strings`,
      );
    }

    this[field] = value.map((item) => item.trim());
  }

  // Regenerate slug only when title changes (includes new documents)
  if (this.isModified("title")) {
    this.slug = generateSlug(this.title);
  }

  // Normalize date/time to consistent stored formats
  this.date = normalizeDateToISO(this.date);
  this.time = normalizeTime(this.time);
});

export const Event: EventModel =
  (mongoose.models.Event as EventModel | undefined) ??
  mongoose.model<IEvent, EventModel>("Event", eventSchema);
