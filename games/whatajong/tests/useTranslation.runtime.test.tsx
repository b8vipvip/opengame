// @vitest-environment jsdom

import { cleanup, render, screen, waitFor } from "@solidjs/testing-library";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/audio", () => ({
  musicVolume: vi.fn(),
}));

import { GlobalStateProvider, createGlobalState } from "@/state/globalState";
import { useTranslation } from "./useTranslation";

function Probe() {
  const t = useTranslation();
  return <span data-testid="settings-title">{t.settings.title()}</span>;
}

function renderApp() {
  let state: ReturnType<typeof createGlobalState> | undefined;
  const App = () => {
    state = createGlobalState();
    return (
      <GlobalStateProvider globalState={state}>
        <Probe />
      </GlobalStateProvider>
    );
  };
  const view = render(() => <App />);
  return { ...view, getState: () => {
    if (!state) throw new Error('Global state was not initialized by the test app');
    return state;
  } };
}

describe("Whatajong runtime locale normalization and persistence", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = "en";
    Object.assign(globalThis, { Howler: { volume: vi.fn() } });
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("normalizes browser/persisted locales, switches dictionaries, and survives reload", async () => {
    localStorage.setItem(
      "global-state-v4",
      JSON.stringify({
        soundVolume: 1,
        musicVolume: 1,
        difficulty: "easy",
        locale: "zh-Hans-CN",
      }),
    );

    const first = renderApp();
    const state = first.getState();

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("zh-CN");
      expect(screen.getByTestId("settings-title").textContent).toBe("设置");
    });

    state.locale = "es-ES";
    await waitFor(() => {
      expect(document.documentElement.lang).toBe("es");
      expect(screen.getByTestId("settings-title").textContent).toBe("Opciones");
    });

    state.locale = "fr-FR";
    await waitFor(() => {
      expect(document.documentElement.lang).toBe("en");
      expect(screen.getByTestId("settings-title").textContent).toBe("Settings");
    });

    state.locale = "zh-CN";
    await waitFor(() => {
      const persisted = JSON.parse(localStorage.getItem("global-state-v4") || "{}");
      expect(persisted.locale).toBe("zh-CN");
      expect(document.documentElement.lang).toBe("zh-CN");
      expect(screen.getByTestId("settings-title").textContent).toBe("设置");
    });

    first.unmount();
    const second = renderApp();
    await waitFor(() => {
      expect(document.documentElement.lang).toBe("zh-CN");
      expect(screen.getByTestId("settings-title").textContent).toBe("设置");
    });
    second.unmount();
  });
});
