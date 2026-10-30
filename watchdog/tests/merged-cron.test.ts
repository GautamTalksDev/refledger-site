import { describe, expect, it } from "vitest";
import { isScheduledRebuildTick } from "../src/index";

describe("merged cron", () => {
  it("runs the scheduled rebuild only on the first tick of every third UTC hour", () => {
    expect(isScheduledRebuildTick(new Date("2026-10-30T03:00:00Z"))).toBe(true);
    expect(isScheduledRebuildTick(new Date("2026-10-30T00:14:59Z"))).toBe(true);
    expect(isScheduledRebuildTick(new Date("2026-10-30T03:15:00Z"))).toBe(false);
    expect(isScheduledRebuildTick(new Date("2026-10-30T04:00:00Z"))).toBe(false);
  });
});
