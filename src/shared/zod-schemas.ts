import { z } from "zod";

export const workspaceSchema = z.object({
  uid: z.string(),
  name: z.string(),
  emails: z.array(z.string()),
  createdAt: z.date(),
  updatedAt: z.date(),
});
export type WorkspaceModel = z.infer<typeof workspaceSchema>;

export const gauthUserSchema = z.object({
  email: z.string(),
  uid: z.string(),
  photoURL: z.string(),
  displayName: z.string(),
});
export type GAuthUser = z.infer<typeof gauthUserSchema>;
