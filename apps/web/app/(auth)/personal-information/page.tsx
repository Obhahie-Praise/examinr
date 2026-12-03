"use client";
import { FileDropZone } from "@/components/ui/file-drop-zone";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import { getonboardingdata, saveonboardingdata } from "@/lib/onboarding";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { uploadFiles } from "@/lib/uploadthing";
import { useTopLoader } from "nextjs-toploader";
import React, { useState, useEffect } from "react";

const PersonalInformation = () => {
  const [fullname, setfullname] = useState("");
  const [preferedname, setpreferedname] = useState("");
  const [profilepicurl, setprofilepicurl] = useState("");
  const [error, seterror] = useState("");
  const [hydrated, sethydrated] = useState(false);

  const router = useRouter();
  const loader = useTopLoader();

  useEffect(() => {
    const current = getonboardingdata();

    setfullname(current.personalinformation?.fullname ?? "");
    setpreferedname(current.personalinformation?.preferedname ?? "");
    setprofilepicurl(current.personalinformation?.profilepicurl ?? "");
    sethydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const current = getonboardingdata();
    saveonboardingdata({
      ...current,
      personalinformation: {
        fullname,
        preferedname,
        profilepicurl,
      },
    });
  }, [fullname, preferedname, profilepicurl, hydrated]);

  return (
    <div className="flex items-center justify-center min-h-full pt-20">
      <div className="">
        <h1 className="text-center font-semibold text-3xl pb-12">
          personal information
        </h1>

        {error && (
          <p className="text-center text-sm text-rose-500 -mt-8 pb-6">
            {error}
          </p>
        )}

        <form
          className="flex flex-col gap-5 w-md"
          onSubmit={(e) => {
            e.preventDefault();
            seterror("");

            if (!fullname.trim()) {
              seterror("please enter your full name.");
              return;
            }

            if (!preferedname.trim()) {
              seterror("please enter your preferred name.");
              return;
            }

            const current = getonboardingdata();

            saveonboardingdata({
              ...current,
              personalinformation: {
                fullname: fullname.trim(),
                preferedname: preferedname.trim(),
                profilepicurl,
              },
            });

            loader.start();
            router.push("/academic-information");
          }}
        >
          <FloatingLabelInput
            label="your fullname"
            defaultValue=""
            type="text"
            value={fullname}
            onChange={(e) => {
              setfullname(e);
              if (error) seterror("");
            }}
            clearable={false}
            className=""
            helperText=""
          />

          <FloatingLabelInput
            label="prefered name"
            defaultValue=""
            type="text"
            value={preferedname}
            onChange={(e) => {
              setpreferedname(e);
              if (error) seterror("");
            }}
            clearable={false}
            className=""
            helperText=""
          />

          {profilepicurl ? (
            <div className="group relative aspect-[3/2] w-full overflow-hidden rounded-2xl sm:rounded-4xl border-[1.5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
              <img
                src={profilepicurl}
                alt="Profile picture preview"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
                <button
                  type="button"
                  onClick={() => {
                    setprofilepicurl("");
                  }}
                  className="cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-medium text-zinc-900 shadow-md transition-transform hover:scale-105"
                >
                  change
                </button>
              </div>
            </div>
          ) : (
            <FileDropZone
              accept="image/*"
              multiple={false}
              showSamples={false}
              className="min-w-full"
              purpose="profile pic"
              onUpload={async (files, onProgress, signal) => {
                const uploadedFiles = await uploadFiles("profilePicture", {
                  files,
                  signal,
                  onUploadProgress: ({ file, progress }) => {
                    onProgress(Math.round((file.size * progress) / 100));
                  },
                });

                const uploadedFile = uploadedFiles[0];

                if (!uploadedFile) {
                  throw new Error("profile picture upload failed.");
                }

                const uploadedUrl = uploadedFile.ufsUrl ?? uploadedFile.url;
                setprofilepicurl(uploadedUrl);
              }}
            />
          )}

          <button
            className={`cursor-pointer flex items-center justify-center gap-3 text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full`}
            type="submit"
          >
            <p className="">next</p>
            <ArrowRight size={20} strokeWidth={2.3} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default PersonalInformation;
