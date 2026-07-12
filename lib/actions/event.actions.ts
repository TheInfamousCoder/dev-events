"use server";

import { Event, type IEvent } from "@/database";
import connectToDatabase from "../mongodb";

export const getSimilarEventsBySlug = async (
  slug: string,
): Promise<IEvent[]> => {
  try {
    await connectToDatabase();

    const event = await Event.findOne({ slug }).lean();

    if (!event?.tags?.length) {
      return [];
    }

    // Exclude current event; match any shared tag
    return await Event.find({
      _id: { $ne: event._id },
      tags: { $in: event.tags },
    })
      .limit(6)
      .lean();
  } catch {
    return [];
  }
};
