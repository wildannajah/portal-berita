import {
  BreakPointHooks,
  breakpointsTailwind,
} from '@react-hooks-library/core';

type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
type Query = 'up' | 'down' | 'between' | 'only';
type Key = Breakpoint;

export default function useResponsive(query: Query, key: Key) {
  const { useGreater, isSmaller } = BreakPointHooks(breakpointsTailwind);

  const mediaUp = useGreater(key);

  const mediaDown = isSmaller(key);

  if (query === 'up') {
    return mediaUp;
  }

  if (query === 'down') {
    return mediaDown;
  }
}
