/**
 * What a views page uses of the Studio. `ViewsHost` is the subset of the SDK's PluginHost (docs/design/plugin-sdk.md)
 * these pages call; the Studio hands the real one to `Page` as `props.host`.
 */
export interface ViewsHost {
  plugin: string;
  /** `/api/...` on the server this Studio is connected to. */
  api(path: string): string;
  fetchJson<T = unknown>(path: string, init?: RequestInit): Promise<T>;
  data<T = unknown>(name: 'map3d' | 'oracles' | 'stats' | 'metrics' | 'search', params?: Record<string, string>): Promise<T>;
  navigate(path: string): void;
}

/** The props the Studio renders a bundle's `Page` with. */
export interface PageProps {
  host: ViewsHost;
  options: Record<string, unknown>;
  params: Record<string, string>;
}
