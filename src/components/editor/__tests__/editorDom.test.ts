import { describe, expect, it } from "vitest";
import { makeSampleProject } from "../../../sample/sampleProject";
import { charOffsetToPoint, renderEditorDom } from "../editorDom";

describe("renderEditorDom", () => {
  it.each(["\n", "First\n", "First\n\n"])(
    "keeps a caret position after the final newline in %j",
    (text) => {
      const host = document.createElement("div");
      renderEditorDom(host, text, []);

      expect(host.textContent).toBe(text);
      expect(host.lastChild).toBeInstanceOf(HTMLBRElement);
      expect(charOffsetToPoint(host, text.length)).toEqual({
        node: host.firstChild,
        offset: text.length,
      });

      renderEditorDom(host, text + "Next", []);
      expect(host.textContent).toBe(text + "Next");
      expect(host.querySelector("br")).toBeNull();
    },
  );

  it("keeps the final caret inside a styled run ending in a newline", () => {
    const host = document.createElement("div");
    const text = "Styled\n";
    const component = {
      ...makeSampleProject().layer.components[0],
      startIndex: 0,
      endIndex: text.length,
    };
    renderEditorDom(host, text, [component]);

    const point = charOffsetToPoint(host, text.length);
    expect(host.textContent).toBe(text);
    expect(point.node.parentElement).toBe(host.querySelector("span"));
    expect(point.node.nextSibling).toBeInstanceOf(HTMLBRElement);
    expect(point.offset).toBe(text.length);
  });
});
