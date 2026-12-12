import { z } from "zod";

export const ScheduleSchema = z.object({
  startHour: z.number(),
  endHour: z.number(),
  startMinute: z.number(),
  endMinute: z.number(),
  name: z.string(),
  description: z.string(),
});

export type ScheduleType = z.infer<typeof ScheduleSchema>;
