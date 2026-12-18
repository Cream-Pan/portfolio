import { describe, expect, it } from "vitest";
import { getYouTubeId } from "./youtube";

describe("getYouTubeId", () => {
  it.each([
    ["https://www.youtube.com/embed/YJVtM-0OyHY", "YJVtM-0OyHY"],
    ["https://www.youtube.com/watch?v=YJVtM-0OyHY", "YJVtM-0OyHY"],
    ["https://youtu.be/YJVtM-0OyHY", "YJVtM-0OyHY"],
    ["https://www.youtube.com/shorts/YJVtM-0OyHY", "YJVtM-0OyHY"],
    ["https://m.youtube.com/watch?v=YJVtM-0OyHY", "YJVtM-0OyHY"],
    ["https://www.youtube-nocookie.com/embed/YJVtM-0OyHY", "YJVtM-0OyHY"],
  ])("%s → %s", (url, id) => {
    expect(getYouTubeId(url)).toBe(id);
  });

  it("v= の後ろにほかのパラメータが続いても ID だけを取る", () => {
    expect(getYouTubeId("https://www.youtube.com/watch?v=YJVtM-0OyHY&t=42s&list=PL1")).toBe(
      "YJVtM-0OyHY"
    );
    expect(getYouTubeId("https://youtu.be/YJVtM-0OyHY?t=42")).toBe("YJVtM-0OyHY");
  });

  it("YouTube 以外の URL やサイト内の動画パスは null", () => {
    expect(getYouTubeId("/movie/sichi2025_demo.mp4")).toBeNull();
    expect(getYouTubeId("https://vimeo.com/123456")).toBeNull();
    expect(getYouTubeId("https://example.com/watch?v=YJVtM-0OyHY")).toBeNull();
  });

  it("ID が取れない・不正な文字を含む URL は null", () => {
    expect(getYouTubeId("https://www.youtube.com/watch")).toBeNull();
    expect(getYouTubeId("https://www.youtube.com/channel/abc")).toBeNull();
    expect(getYouTubeId("https://youtu.be/")).toBeNull();
    expect(getYouTubeId("https://www.youtube.com/watch?v=abc%22onload%3D")).toBeNull();
  });
});
