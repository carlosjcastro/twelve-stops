import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { ToyViewer } from "@/features/toys/scene/ToyViewer";

vi.mock("@/features/toys/scene/ToyScene", () => ({
  default: () => {
    throw new Error("The scene failed");
  },
}));

function renderViewer() {
  render(
    <ToyViewer
      pieces={[]}
      turn={0}
      touches={0}
      onTouch={vi.fn()}
      description="A teal robot"
      loading="Building the toy"
      unavailable="The toy can't be drawn"
    />,
  );
}

test("describes the toy in words when the browser can't draw in 3D", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

  renderViewer();

  expect(screen.getByText("The toy can't be drawn")).toBeInTheDocument();
  expect(screen.getByText("A teal robot")).toBeInTheDocument();
});

test("describes the toy in words when the scene fails", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    {} as WebGL2RenderingContext,
  );
  vi.spyOn(console, "error").mockImplementation(() => undefined);

  renderViewer();

  expect(screen.getByText("Building the toy")).toBeInTheDocument();
  expect(await screen.findByText("The toy can't be drawn")).toBeInTheDocument();
  expect(screen.getByText("A teal robot")).toBeInTheDocument();
});
