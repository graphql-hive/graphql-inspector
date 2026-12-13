import 'vitest';

declare module 'vitest' {
  interface Matchers<R, T> {
    toHaveBeenCalledNormalized(expected: string): R;
  }
}
