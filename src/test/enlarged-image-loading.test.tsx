import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Route } from "@/routes/index";

const enlargedImageRender = vi.hoisted(() => vi.fn());

vi.mock("@/components/overlays/EnlargedImage", () => ({
  EnlargedImage: () => {
    enlargedImageRender();
    return <div data-testid="deferred-enlarged-image" />;
  },
}));

vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);
const Index = Route.options.component as React.ComponentType;

beforeEach(() => enlargedImageRender.mockClear());
afterEach(cleanup);

function renderPage() {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <Index />
    </QueryClientProvider>,
  );
}

it("loads the enlarged-image viewer only after an image is selected", async () => {
  renderPage();
  expect(enlargedImageRender).not.toHaveBeenCalled();
  expect(screen.queryByTestId("deferred-enlarged-image")).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Enlarge Complete Site Redesign" }));

  expect(await screen.findByTestId("deferred-enlarged-image")).toBeInTheDocument();
  expect(enlargedImageRender).toHaveBeenCalled();
});
