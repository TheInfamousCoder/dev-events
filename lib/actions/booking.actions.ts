"use server";

import { Booking } from "@/database";
import connectToDatabase from "../mongodb";

export const createBooking = async ({
  eventId,
  email,
}: {
  eventId: string;
  email: string;
}) => {
  try {
    await connectToDatabase();

    const booking = await Booking.create({ eventId, email });

    return { success: true, booking: booking.toObject() };
  } catch (e) {
    console.error("Create booking failed", e);

    return {
      success: false,
      error: e instanceof Error ? e.message : "Unknown error",
    };
  }
};
