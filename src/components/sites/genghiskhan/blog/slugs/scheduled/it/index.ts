import type { ScheduledLotSlugs } from "../../../posts";
import { lot1 } from "./lot-1";
import { lot2 } from "./lot-2";
import { lot3 } from "./lot-3";
import { lot4 } from "./lot-4";

export const scheduledSlugs: ScheduledLotSlugs = { ...lot1, ...lot2, ...lot3, ...lot4 };
