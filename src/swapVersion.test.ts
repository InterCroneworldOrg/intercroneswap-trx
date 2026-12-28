import { versionedPath } from './swapVersion';

it.each([
  ['/', '/v2/swap'],
  ['/pool', '/v2/pool'],
  ['/v1/swap', '/v2/swap'],
  ['/v2/add/TRX', '/v2/add/TRX'],
])('normalizes %s to %s', (path, expected) => {
  expect(versionedPath(path)).toBe(expected);
});
