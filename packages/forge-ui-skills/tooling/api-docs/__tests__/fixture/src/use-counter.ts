export function useCounter(start: number): {
  count: number;
  increment(): void;
} {
  let count = start;
  return {
    count,
    increment() {
      count += 1;
    },
  };
}
