"use client";

import { useState } from "react";
import Heading from "@/components/Heading";
import {
    Lightbulb,
    Lock,
    Minus,
    Plus,
    Thermometer,
    Unlock,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import CountUp from "react-countup";

type Room = {
    name: string;
    lightsOn: boolean;
    brightness: number;
    temp: number;
    doorLocked: boolean;
    devices: number;
};

const INITIAL_ROOMS: Room[] = [
    {
        name: "Living Room",
        lightsOn: true,
        brightness: 82,
        temp: 22,
        doorLocked: true,
        devices: 6,
    },
    {
        name: "Bedroom",
        lightsOn: false,
        brightness: 15,
        temp: 20,
        doorLocked: true,
        devices: 4,
    },
    {
        name: "Kitchen",
        lightsOn: true,
        brightness: 60,
        temp: 23,
        doorLocked: false,
        devices: 5,
    },
    {
        name: "Garage",
        lightsOn: false,
        brightness: 0,
        temp: 18,
        doorLocked: true,
        devices: 2,
    },
];

const TEMP_MIN = 16;
const TEMP_MAX = 30;

const InteractiveDashboard = () => {
    const reduceMotion = useReducedMotion();
    const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
    const [activeIndex, setActiveIndex] = useState(0);
    const [justUpdated, setJustUpdated] = useState(false);

    const room = rooms[activeIndex];

    const updateRoom = (changes: Partial<Room>) => {
        setRooms((prev) =>
            prev.map((r, i) => (i === activeIndex ? { ...r, ...changes } : r)),
        );
    };

    const toggleLights = () => updateRoom({ lightsOn: !room.lightsOn });

    const setBrightness = (value: number) => updateRoom({ brightness: value });

    const adjustTemp = (delta: number) =>
        updateRoom({
            temp: Math.min(TEMP_MAX, Math.max(TEMP_MIN, room.temp + delta)),
        });

    const toggleDoor = () => {
        updateRoom({ doorLocked: !room.doorLocked });
        setJustUpdated(true);
        window.setTimeout(() => setJustUpdated(false), 1500);
    };

    const avgTemp = rooms.reduce((sum, r) => sum + r.temp, 0) / rooms.length;
    const lightsOnCount = rooms.filter((r) => r.lightsOn).length;
    const doorsLockedCount = rooms.filter((r) => r.doorLocked).length;

    const tempPercent = ((room.temp - TEMP_MIN) / (TEMP_MAX - TEMP_MIN)) * 100;

    return (
        <section className="px-4 py-20 sm:py-24">
            <div className="mx-auto max-w-5xl">
                <Heading title="What's happening in the Garage?" />

                <div className="mt-10 overflow-hidden rounded-4xl border border-accent/15 bg-card/60 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-8">
                    {/* Room switcher */}
                    <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-text/10 bg-background/40 p-1">
                        {rooms.map((r, i) => (
                            <button
                                key={r.name}
                                onClick={() => setActiveIndex(i)}
                                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                                    i === activeIndex
                                        ? "text-background"
                                        : "text-text/60 hover:text-text"
                                }`}
                            >
                                {i === activeIndex && (
                                    <motion.span
                                        layoutId="activeRoomTab"
                                        className="absolute inset-0 z-0 rounded-full bg-accent"
                                        transition={
                                            reduceMotion
                                                ? { duration: 0 }
                                                : {
                                                      type: "spring",
                                                      stiffness: 400,
                                                      damping: 32,
                                                  }
                                        }
                                    />
                                )}
                                <span className="relative z-10 whitespace-nowrap">
                                    {r.name}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Controls grid */}
                    <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
                        {/* Lights */}
                        <div className="rounded-2xl border border-accent/15 bg-background/40 p-5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <Lightbulb
                                        className="h-4 w-4 text-accent"
                                        strokeWidth={1.75}
                                    />
                                    <span className="text-sm font-medium text-text">
                                        Lights
                                    </span>
                                </div>
                                <button
                                    role="switch"
                                    aria-checked={room.lightsOn}
                                    aria-label="Toggle lights"
                                    onClick={toggleLights}
                                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                                        room.lightsOn
                                            ? "bg-accent"
                                            : "bg-text/15"
                                    }`}
                                >
                                    <motion.span
                                        layout
                                        transition={
                                            reduceMotion
                                                ? { duration: 0 }
                                                : {
                                                      type: "spring",
                                                      stiffness: 500,
                                                      damping: 32,
                                                  }
                                        }
                                        className="absolute top-0.5 h-5 w-5 rounded-full bg-background shadow"
                                        style={{
                                            left: room.lightsOn
                                                ? "22px"
                                                : "2px",
                                        }}
                                    />
                                </button>
                            </div>

                            <p className="mt-6 font-heading text-4xl font-semibold text-text">
                                <CountUp
                                    end={room.lightsOn ? room.brightness : 0}
                                    duration={0.7}
                                    preserveValue
                                    suffix="%"
                                />
                            </p>
                            <p className="text-xs text-text/50">Brightness</p>

                            <input
                                type="range"
                                value={room.brightness}
                                disabled={!room.lightsOn}
                                onChange={(e) =>
                                    setBrightness(Number(e.target.value))
                                }
                                aria-label="Brightness"
                                className="accent-accent mt-5 w-full disabled:opacity-30"
                            />
                        </div>

                        {/* Temperature */}
                        <div className="rounded-2xl border border-accent/15 bg-background/40 p-5">
                            <div className="flex items-center gap-2.5">
                                <Thermometer
                                    className="h-4 w-4 text-accent"
                                    strokeWidth={1.75}
                                />
                                <span className="text-sm font-medium text-text">
                                    Temperature
                                </span>
                            </div>

                            <div className="mt-5 flex items-center justify-center">
                                <div
                                    className="relative size-24 shrink-0 rounded-full"
                                    style={{
                                        background: `conic-gradient(var(--color-accent) 0% ${tempPercent}%, rgba(248,250,252,0.1) ${tempPercent}% 100%)`,
                                    }}
                                >
                                    <div className="absolute inset-1 flex items-center justify-center rounded-full bg-card">
                                        <span className="font-heading text-xl font-semibold text-text">
                                            <CountUp
                                                end={room.temp}
                                                duration={0.6}
                                                preserveValue
                                                suffix="°"
                                            />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-center gap-3">
                                <button
                                    onClick={() => adjustTemp(-1)}
                                    aria-label="Decrease temperature"
                                    className="flex size-9 items-center justify-center rounded-full border border-text/10 text-text/70 transition-colors duration-200 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                                >
                                    <Minus className="size-4" />
                                </button>
                                <button
                                    onClick={() => adjustTemp(1)}
                                    aria-label="Increase temperature"
                                    className="flex size-9 items-center justify-center rounded-full border border-text/10 text-text/70 transition-colors duration-200 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                                >
                                    <Plus className="size-4" />
                                </button>
                            </div>
                        </div>

                        {/* Doors */}
                        <div className="rounded-2xl border border-accent/15 bg-background/40 p-5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    {room.doorLocked ? (
                                        <Lock
                                            className="h-4 w-4 text-accent"
                                            strokeWidth={1.75}
                                        />
                                    ) : (
                                        <Unlock
                                            className="h-4 w-4 text-amber-400"
                                            strokeWidth={1.75}
                                        />
                                    )}
                                    <span className="text-sm font-medium text-text">
                                        Front Door
                                    </span>
                                </div>
                                <AnimatePresence>
                                    {justUpdated && (
                                        <motion.span
                                            initial={{ opacity: 0, y: -4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="text-[10px] font-medium text-accent"
                                        >
                                            Updated
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={
                                        room.doorLocked ? "locked" : "unlocked"
                                    }
                                    initial={{
                                        opacity: 0,
                                        y: reduceMotion ? 0 : 6,
                                    }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{
                                        opacity: 0,
                                        y: reduceMotion ? 0 : -6,
                                    }}
                                    transition={{ duration: 0.25 }}
                                    className={`mt-6 font-heading text-4xl font-semibold ${
                                        room.doorLocked
                                            ? "text-text"
                                            : "text-amber-400"
                                    }`}
                                >
                                    {room.doorLocked ? "Locked" : "Unlocked"}
                                </motion.p>
                            </AnimatePresence>
                            
                            <p className="text-xs text-text/50">Status</p>

                            <button
                                onClick={toggleDoor}
                                className={`mt-5 w-full rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                                    room.doorLocked
                                        ? "border border-accent/40 text-accent hover:bg-accent/10"
                                        : "bg-amber-400 text-background hover:bg-amber-300"
                                }`}
                            >
                                {room.doorLocked ? "Unlock" : "Lock"}
                            </button>
                        </div>
                        
                    </div>

                    {/* Overview strip */}
                    <div className="mt-6 grid grid-cols-3 gap-3 border-t border-text/10 pt-6">
                        <div className="text-center">
                            <p className="font-heading text-2xl font-semibold text-text sm:text-3xl">
                                <CountUp
                                    end={lightsOnCount}
                                    duration={0.6}
                                    preserveValue
                                />
                                <span className="text-text/40">
                                    /{rooms.length}
                                </span>
                            </p>
                            <p className="mt-1 text-xs text-text/50">
                                Rooms Lit
                            </p>
                        </div>
                        <div className="text-center">
                            <p className="font-heading text-2xl font-semibold text-text sm:text-3xl">
                                <CountUp
                                    end={avgTemp}
                                    duration={0.6}
                                    preserveValue
                                    decimals={1}
                                    suffix="°"
                                />
                            </p>
                            <p className="mt-1 text-xs text-text/50">
                                Avg Temp
                            </p>
                        </div>
                        <div className="text-center">
                            <p className="font-heading text-2xl font-semibold text-text sm:text-3xl">
                                <CountUp
                                    end={doorsLockedCount}
                                    duration={0.6}
                                    preserveValue
                                />
                                <span className="text-text/40">
                                    /{rooms.length}
                                </span>
                            </p>
                            <p className="mt-1 text-xs text-text/50">
                                Doors Locked
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InteractiveDashboard;
