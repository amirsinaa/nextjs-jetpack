import '@testing-library/jest-dom';
import { clearImmediate, setImmediate } from 'node:timers';

import { server } from '@/utils/test-utilities/server';

Object.assign(globalThis, { clearImmediate, setImmediate });

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
