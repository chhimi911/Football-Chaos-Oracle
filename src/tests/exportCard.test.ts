import { describe, expect, it } from "vitest";
import { getExportDimensions } from "@/lib/exportCard";

describe("getExportDimensions", () => {
  it("includes content that extends beyond the visible card box", () => {
    const node = {
      getBoundingClientRect: () => ({ width: 560.2, height: 640.1 }),
      offsetHeight: 640,
      offsetWidth: 560,
      scrollHeight: 672,
      scrollWidth: 618,
    } as unknown as HTMLElement;

    expect(getExportDimensions(node)).toEqual({
      width: 618,
      height: 672,
    });
  });

  it("rounds fractional visible dimensions up to avoid edge clipping", () => {
    const node = {
      getBoundingClientRect: () => ({ width: 559.4, height: 639.2 }),
      offsetHeight: 639,
      offsetWidth: 559,
      scrollHeight: 639,
      scrollWidth: 559,
    } as unknown as HTMLElement;

    expect(getExportDimensions(node)).toEqual({
      width: 560,
      height: 640,
    });
  });
});
