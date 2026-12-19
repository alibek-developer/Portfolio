import { describe, expect, it } from "vitest";
import { isLang, localePath } from "@/lib/i18n";
import { parseRich } from "@/lib/rich";

describe("i18n helpers", () => {
  it("isLang accepts only en and uz", () => {
    expect(isLang("en")).toBe(true);
    expect(isLang("uz")).toBe(true);
    expect(isLang("ru")).toBe(false);
    expect(isLang(undefined)).toBe(false);
  });
  it("localePath keeps English at the root and prefixes Uzbek", () => {
    expect(localePath("en", "/")).toBe("/");
    expect(localePath("uz", "/")).toBe("/uz");
    expect(localePath("en", "/work/hdp-academy")).toBe("/work/hdp-academy");
    expect(localePath("uz", "/work/hdp-academy")).toBe("/uz/work/hdp-academy");
    expect(localePath("uz", "/#contact")).toBe("/uz#contact");
    expect(localePath("en", "/#contact")).toBe("/#contact");
  });
});

describe("parseRich", () => {
  it("splits *accent* markers into segments", () => {
    expect(parseRich("with *code & creativity.*")).toEqual([
      { text: "with ", accent: false },
      { text: "code & creativity.", accent: true },
    ]);
  });
  it("returns one plain segment when there is no marker", () => {
    expect(parseRich("plain")).toEqual([{ text: "plain", accent: false }]);
  });
  it("treats an unmatched marker as plain text", () => {
    expect(parseRich("a * b")).toEqual([{ text: "a * b", accent: false }]);
  });
});
