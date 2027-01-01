import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { Workbench } from "@/features/toys/workbench/Workbench";

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

  render(
    <Workbench
      toys={[
        { name: "Robot", description: "A teal robot", pieces: [] },
        { name: "Shapes", description: "A wooden shelf", pieces: [] },
      ]}
      messages={{
        choose: "Choose a toy",
        turn: "Turn the toy",
        touch: "Touch the toy",
        loading: "Building the toy",
        unavailable: "The toy can't be drawn",
      }}
    />,
  );
});

test("starts with the first toy", () => {
  expect(screen.getByRole("group", { name: "Choose a toy" })).toBeInTheDocument();
  expect(screen.getByRole("radio", { name: "Robot" })).toBeChecked();
  expect(screen.getByText("A teal robot")).toBeInTheDocument();
});

test("changes the toy from the keyboard", async () => {
  const user = userEvent.setup();

  await user.tab();
  await user.keyboard("{ArrowDown}");

  expect(screen.getByRole("radio", { name: "Shapes" })).toBeChecked();
  expect(screen.getByText("A wooden shelf")).toBeInTheDocument();
  expect(screen.queryByText("A teal robot")).not.toBeInTheDocument();
});
