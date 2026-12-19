import { getServerSession } from "@/lib/auth-server";
import {
  createUploadthing,
  type FileRouter,
} from "uploadthing/server";
import { UploadThingError } from "uploadthing/server";

const f = createUploadthing();

export const ourFileRouter = {
  profilePicture: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 1,
      minFileCount: 1,
    },
  })
    .middleware(async ({ req }) => {
      const session = await getServerSession(req.headers);

      const userId = session?.user?.id;

      if (!userId) {
        throw new UploadThingError(
          "you must be signed in to upload a profile picture."
        );
      }

      return { userId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return {
        userId: metadata.userId,
        url: file.ufsUrl,
      };
    }),
  bugScreenshot: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 5,
      minFileCount: 1,
    },
  })
    .middleware(async ({ req }) => {
      const session = await getServerSession(req.headers);

      const userId = session?.user?.id;

      if (!userId) {
        throw new UploadThingError(
          "you must be signed in to upload screenshots."
        );
      }

      return { userId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return {
        userId: metadata.userId,
        url: file.ufsUrl,
      };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;