import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { ToyViewer } from "@/features/toys/scene/ToyViewer";

test("describes the toy in words when the browser can't draw in 3D", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

  render(
    <ToyViewer
      pieces={[]}
      description="A teal robot"
      loading="Building the toy"
      unavailable="This browser can't draw in 3D"
    />,
  );

  expect(screen.getByText("This browser can't draw in 3D")).toBeInTheDocument();
  expect(screen.getByText("A teal robot")).toBeInTheDocument();
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
});
