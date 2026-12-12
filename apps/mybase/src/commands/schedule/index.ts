import type { Command } from "gunshi";
import { addSchedule } from "../../schedule/addSchedule.ts";

export const scheduleCommand: Command = {
  name: "schedule",
  description: "scheduled by json",

  subCommands: {
    add: {
      name: "add",
      run: addSchedule,
    },
  },
};
