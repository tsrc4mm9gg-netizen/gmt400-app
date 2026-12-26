import { describe, expect, it } from "vitest";
import { cn } from "./cn";
import { buttonVariants } from "../components/ui/button";

describe("cn", () => {
  it("łączy klasy i rozwiązuje konflikty Tailwind", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("rounded-md", false && "hidden", "text-sm")).toBe("rounded-md text-sm");
  });
});

describe("Button variants (DESIGN.md)", () => {
  it("primary jest bursztynowy, promień ostry, cel dotykowy min. 44px", () => {
    const cls = buttonVariants({ variant: "primary", size: "md" });
    expect(cls).toContain("bg-[#ffb340]");
    expect(cls).toContain("rounded-md");
    expect(cls).toContain("min-h-11");
    expect(cls).not.toContain("rounded-full");
  });
});
