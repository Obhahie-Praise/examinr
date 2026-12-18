"use client";
import {
  Bell,
  BookOpen,
  BookOpenCheck,
  Bug,
  ChevronsUpDown,
  CircleQuestionMark,
  Command,
  Gamepad2,
  LayoutGridCircles,
  LogOut,
  PanelLeftClose,
  Search,
  Settings,
  Swords,
  TrendingUp,
  Trophy,
  UserPlus,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { AnimatedThemeToggler } from "../ui/animated-theme-toggler";
import { SearchModal } from "../ui/search-modal";
import { NotificationsModal } from "../ui/notifications-modal";
import { authClient } from "@/lib/auth-client";

const StudentSidebar = () => {
  const [iscollasped, setiscollasped] = useState(false);
  const [issearchopen, setissearchopen] = useState(false);
  const [isnotifopen, setisnotifopen] = useState(false);
  const [isprofileopen, setisprofileopen] = useState(false);

  const notifbtnref = useRef<HTMLButtonElement>(null);
  const profilebtnref = useRef<HTMLButtonElement>(null);
  const profilemodalref = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  useEffect(() => {
    if (!isprofileopen) return;

    const handlemousedown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        profilemodalref.current &&
        !profilemodalref.current.contains(target) &&
        !(profilebtnref.current && profilebtnref.current.contains(target))
      ) {
        setisprofileopen(false);
      }
    };

    const handlekeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setisprofileopen(false);
      }
    };

    document.addEventListener("mousedown", handlemousedown);
    document.addEventListener("keydown", handlekeydown);

    return () => {
      document.removeEventListener("mousedown", handlemousedown);
      document.removeEventListener("keydown", handlekeydown);
    };
  }, [isprofileopen]);

  const navitems = [
    {
      label: "dashboard",
      href: "/dashboard",
      icon: LayoutGridCircles,
    },
    {
      label: "study",
      href: "/study",
      icon: BookOpen,
    },
    {
      label: "practice",
      href: "/practice",
      icon: BookOpenCheck,
    },
    {
      label: "challenges",
      href: "/challenges",
      icon: Swords,
    },
    {
      label: "games",
      href: "/games",
      icon: Gamepad2,
    },
    {
      label: "leaderboards",
      href: "/leaderboards",
      icon: Trophy,
    },
    {
      label: "my progress",
      href: "/progress",
      icon: TrendingUp,
    },
    {
      label: "settings",
      href: "/settings",
      icon: Settings,
    },
  ];

  const handlelogout = async () => {
    setisprofileopen(false);
    await authClient.signOut();
    router.push("/sign-in");
  };

  return (
    <aside
      className={`${iscollasped ? "w-16 p-2 items-center" : "w-60 px-3 pt-3"} transition-all h-full flex flex-col justify-between`}
    >
      <div className="w-full">
        <div
          className={`w-full flex items-center pb-4 ${iscollasped ? "justify-center" : "justify-between"}`}
        >
          {iscollasped ? (
            <div className="group relative flex h-8 w-8 items-center justify-center">
              <Image
                src="/favicon.svg"
                alt="examinr logo"
                width={20}
                height={20}
                className="transition-opacity duration-150 group-hover:opacity-0"
              />
              <button
                onClick={() => setiscollasped(false)}
                aria-label="Expand sidebar"
                className="absolute inset-0 flex items-center justify-center rounded-full opacity-0 transition-all hover:bg-neutral-400/10 hover:text-neutral-600 focus:opacity-100 group-hover:opacity-100 cursor-pointer"
              >
                <PanelLeftClose
                  size={18}
                  strokeWidth={1.3}
                  className="rotate-180"
                />
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <Image
                  src="/favicon.svg"
                  alt="examinr logo"
                  width={20}
                  height={20}
                />
              </div>
              <button
                onClick={() => setiscollasped(true)}
                aria-label="Collapse sidebar"
                className="p-1.25 dark:text-neutral-300 text-neutral-600 hover:bg-neutral-400/10 rounded-full transition-colors cursor-pointer hover:text-neutral-600"
              >
                <PanelLeftClose size={18} strokeWidth={1.3} />
              </button>
            </>
          )}
        </div>

        {!iscollasped && (
          <button
            type="button"
            onClick={() => setissearchopen(true)}
            className="text-sm text-neutral-500 flex items-center justify-between py-2 px-3 bg-neutral-300/80 dark:bg-neutral-900 rounded-full w-full cursor-pointer hover:bg-neutral-300/40 transition-all"
          >
            <div className="flex items-center gap-2">
              <Search size={16} />
              <p className="">search</p>
            </div>
            <div className="flex items-center gap-2">
              <Command size={14} />
              <p className="">k</p>
            </div>
          </button>
        )}

        <div className={`py-4 space-y-1 ${iscollasped ? "flex flex-col items-center gap-1" : ""}`}>
          {navitems.map((link) => {
            const iscurrent = pathname == link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                title={iscollasped ? link.label : undefined}
                className={`flex items-center font-medium rounded-full transition-all ${iscollasped ? "justify-center w-10 h-10 p-0" : "gap-3 px-3 py-2"} ${iscurrent ? "bg-blue-500 text-white hover:bg-blue-500/80 transition-all" : "hover:bg-neutral-400/10 text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:bg-neutral-600/10"} `}
              >
                <link.icon size={17} strokeWidth={2} />
                {!iscollasped && <p className={`text-sm`}>{link.label}</p>}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="w-full">
        <div
          className={`flex items-center gap-4 pb-4 text-neutral-600 dark:text-neutral-400 ${iscollasped ? "flex-col justify-center scale-85" : "justify-start scale-90"}`}
        >
          <Link href={"/help"} title="help" className="cursor-pointer dark:hover:text-white transition-all hover:text-black">
            <CircleQuestionMark size={20} strokeWidth={1.4} />
          </Link>
          <Link href={"/reportbug"} title="report a bug" className="cursor-pointer dark:hover:text-white transition-all hover:text-black">
            <Bug size={20} strokeWidth={1.4} />
          </Link>
          <div className="relative flex items-center justify-center">
            <button
              ref={notifbtnref}
              type="button"
              title="notifications"
              onClick={() => setisnotifopen((prev) => !prev)}
              className="cursor-pointer dark:hover:text-white transition-all hover:text-black flex items-center justify-center"
            >
              <Bell size={20} strokeWidth={1.4} />
            </button>
            <NotificationsModal
              open={isnotifopen}
              onclose={() => setisnotifopen(false)}
              triggerref={notifbtnref}
            />
          </div>
          <div title="toggle theme" className="flex items-center justify-center dark:hover:text-white transition-all hover:text-black">
            <AnimatedThemeToggler />
          </div>
        </div>
        <div className="relative w-full flex justify-center">
          <button
            ref={profilebtnref}
            type="button"
            onClick={() => setisprofileopen((prev) => !prev)}
            className={`flex items-center rounded-full hover:bg-neutral-400/20  dark:hover:bg-neutral-600/10 transition-colors cursor-pointer ${iscollasped ? "justify-center p-1.5" : "justify-between w-full pl-2 pr-3 py-2"}`}
          >
            <div className="flex items-center gap-2">
              <div className="">
                {user?.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "User avatar"}
                    width={32}
                    height={32}
                    className="rounded-full shrink-0 object-cover"
                  />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-black dark:bg-white dark:text-black text-white flex items-center justify-center shrink-0">
                    <UserRound size={18} strokeWidth={2} />
                  </div>
                )}
              </div>
              {!iscollasped && (
                <div className="">
                  <p className="text-sm font-medium text-start leading-none">
                    {isPending ? "loading..." : user?.name}
                  </p>
                  <p className="text-xs">
                    {isPending ? "loading..." : user?.email}
                  </p>
                </div>
              )}
            </div>
            {!iscollasped && <ChevronsUpDown size={16} strokeWidth={1.6} />}
          </button>

          {isprofileopen && (
            <div
              ref={profilemodalref}
              className={`absolute z-50 w-56 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-1 shadow-xl ${iscollasped ? "left-full bottom-0 ml-3" : "bottom-full left-0 mb-2 w-full"}`}
            >
              <div className="px-2.5 py-2">
                <p className="text-sm font-medium leading-tight truncate">
                  {isPending ? "loading..." : user?.name}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                  {isPending ? "loading..." : user?.email}
                </p>
              </div>
              <div className="my-1 h-px bg-neutral-200 dark:bg-neutral-800" />
              <button
                type="button"
                onClick={() => setisprofileopen(false)}
                className="flex w-full font-medium items-center gap-3 rounded-full px-3 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <UserPlus size={17} strokeWidth={2} />
                <span>invite a friend</span>
              </button>
              <button
                type="button"
                onClick={handlelogout}
                className="flex w-full font-medium items-center gap-3 rounded-full px-3 py-2 text-sm text-rose-600 hover:bg-rose-500/10 transition-colors cursor-pointer"
              >
                <LogOut size={16} strokeWidth={2} />
                <span>logout</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <SearchModal
        open={issearchopen}
        onclose={() => setissearchopen(false)}
      />
    </aside>
  );
};

export default StudentSidebar;
