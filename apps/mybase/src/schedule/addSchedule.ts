import { ScheduleSchema } from "./type";

export const addSchedule = async (): Promise<void> => {
  const SchemaCheck = ScheduleSchema.check();
};
