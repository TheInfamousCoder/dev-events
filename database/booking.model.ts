import mongoose, {
  HydratedDocument,
  Model,
  Schema,
  Types,
} from "mongoose";

import { Event } from "./event.model";

export interface IBooking {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BookingDocument = HydratedDocument<IBooking>;

export type BookingModel = Model<IBooking>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string) => EMAIL_REGEX.test(value),
        message: "Invalid email format",
      },
    },
  },
  {
    timestamps: true,
    strict: "throw",
  },
);

bookingSchema.index({ eventId: 1 });

bookingSchema.pre("save", async function () {
  const email = this.email?.trim().toLowerCase();

  if (!email || !EMAIL_REGEX.test(email)) {
    throw new Error("A valid email is required");
  }

  this.email = email;

  // Ensure referenced event exists before persisting booking
  const eventExists = await Event.exists({ _id: this.eventId });

  if (!eventExists) {
    throw new Error(`Event with id "${this.eventId}" does not exist`);
  }
});

export const Booking: BookingModel =
  (mongoose.models.Booking as BookingModel | undefined) ??
  mongoose.model<IBooking, BookingModel>("Booking", bookingSchema);
