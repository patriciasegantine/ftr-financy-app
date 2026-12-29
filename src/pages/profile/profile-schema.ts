import { z } from "zod";
import { nameSchema } from "../../auth/name-schema";

export const profileSchema = z.object({ name: nameSchema });

export type ProfileFormValues = z.infer<typeof profileSchema>;
