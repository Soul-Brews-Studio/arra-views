/** What the Studio lends a bundle (docs/design/plugin-sdk.md): only the names these pages import are declared. */
declare module '@arra/ui' {
  export function useNavTo(): (path: string) => void;
}

/** Bun's bundler turns a CSS module into class names plus a css asset (knowledge-map-3d uses one). */
declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}
