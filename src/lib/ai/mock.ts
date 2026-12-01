import type { AIProvider } from "./types";

// Fixed example output (not a real parse of the input) so the UI can be
// exercised on every state — priorities, tags, dates, and unparsed — without
// a live API call.
function buildMockFragments(todayISO: string) {
  return [
    {
      title: "call the accountant",
      priority: "high",
      due_date: todayISO,
      time_estimate_min: 15,
      tags: ["call"],
      source_text: "urgently call the accountant before lunch",
    },
    {
      title: "buy milk",
      priority: "low",
      tags: ["shopping"],
      source_text: "buy milk",
    },
    {
      title: "book a dentist appointment",
      priority: "medium",
      tags: [],
      source_text: "sometime this week book a dentist appointment",
    },
    {
      title: "hm... that thing with Olya, and there was something else",
      priority: "medium",
      tags: [],
      source_text: "hm... not sure, that thing with Olya, and there was something else",
      unparsed: true,
    },
  ];
}

export const mockProvider: AIProvider = {
  async generate(_text, todayISO) {
    return JSON.stringify(buildMockFragments(todayISO));
  },
};
