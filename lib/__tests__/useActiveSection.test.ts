import { renderHook, act } from "@testing-library/react";
import { useActiveSection } from "../useActiveSection";
import { navItems } from "../data";

describe("useActiveSection", () => {
  let observeMock: any;
  let disconnectMock: any;
  let intersectionCallback: any;

  beforeEach(() => {
    observeMock = vi.fn();
    disconnectMock = vi.fn();

    class MockIntersectionObserver {
      constructor(callback: any) {
        intersectionCallback = callback;
      }
      observe = observeMock;
      disconnect = disconnectMock;
      unobserve = vi.fn();
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

    navItems.forEach(({ id }) => {
      const element = document.createElement("div");
      element.id = id;
      document.body.appendChild(element);
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("should initialize with the first nav item id", () => {
    const { result } = renderHook(() => useActiveSection());
    expect(result.current).toBe(navItems[0].id);
  });

  it("should update active section when intersection observer triggers", () => {
    const { result } = renderHook(() => useActiveSection());

    expect(result.current).toBe(navItems[0].id);

    act(() => {
      const targetEl = document.createElement("div");
      targetEl.id = navItems[1].id;
      intersectionCallback([
        {
          isIntersecting: true,
          target: targetEl,
        },
      ]);
    });

    expect(result.current).toBe(navItems[1].id);
  });
});
