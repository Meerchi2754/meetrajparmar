"use client";

import { useSyncExternalStore } from "react";

// Things a visitor can discover in the hero scene, with a hint for each.
export const DISCOVERIES = [
  { id: "books", name: "Read the books", hint: "The shelf knows where I studied." },
  { id: "terminal", name: "Used the terminal", hint: "The big screen takes commands." },
  { id: "laptop", name: "Opened the laptop", hint: "What is he working on?" },
  { id: "car", name: "Drove the car", hint: "Catch the car, then use the arrow keys." },
  { id: "weather", name: "Changed the weather", hint: "Click the view outside." },
  { id: "headphones", name: "Played some music", hint: "He asked for music." },
  { id: "chai", name: "Served the chai", hint: "He asked for tea." },
  { id: "water", name: "Watered the sunflower", hint: "The watering can is on the shelf." },
  { id: "snowball", name: "Threw a snowball", hint: "Click the snow on the window sill." },
  { id: "lamp", name: "Switched the lamp", hint: "Let there be light. Or dark." },
] as const;

export type DiscoveryId = (typeof DISCOVERIES)[number]["id"];

const STORAGE_KEY = "discoveries";
const NONE: readonly DiscoveryId[] = [];

// Null until it has been read from localStorage, in the browser only.
let found: readonly DiscoveryId[] | null = null;
const listeners = new Set<() => void>();

const getSnapshot = () => {
  if (!found) {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      found = DISCOVERIES.map(({ id }) => id).filter(
        (id) => Array.isArray(saved) && saved.includes(id)
      );
    } catch {
      found = NONE;
    }
  }
  return found;
};

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
};

export const discover = (id: DiscoveryId) => {
  const current = getSnapshot();
  if (current.includes(id)) return;
  found = [...current, id];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    // Ignore: it still counts for this visit.
  }
  listeners.forEach((listener) => listener());
};

export const useDiscoveries = () => useSyncExternalStore(subscribe, getSnapshot, () => NONE);
