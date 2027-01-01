import { writeFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { sandbox } from "./harness.ts";

describe("Obsidian on this Mac", () => {
  test("plan context and basket lines warn on stderr when Obsidian isn't running, and keep their JSON whole", async () => {
    const { run, fake } = await sandbox();
    await writeFile(path.join(await fake("obsidian"), "fake.json"), JSON.stringify({ running: false }));

    for (const args of [["plan", "context"], ["basket", "lines", "--week", "2026-11-21"]]) {
      const result = await run(args, { now: "2026-11-20T10:00" });

      expect(result.code).toBe(0);
      expect(result.stderr).toMatch(/^Warning: Obsidian isn't running on this Mac\..*Open Obsidian and let it sync\.$/m);
      expect(() => JSON.parse(result.stdout)).not.toThrow();
    }
  });

  test("no warning while Obsidian runs", async () => {
    const { run, fake } = await sandbox();
    await fake("obsidian");

    const context = await run(["plan", "context"], { now: "2026-11-20T10:00" });

    expect(context.code).toBe(0);
    expect(context.stderr).toBe("");
  });
});
