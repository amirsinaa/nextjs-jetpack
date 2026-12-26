import { HttpResponse, http } from 'msw';

import api from '@/modules/core/api/axios';
import { server } from '@/utils/test-utilities/server';

const url = 'http://localhost/items';

describe('api', () => {
  it.each(['post', 'put', 'patch'] as const)(
    'sends the body and the config of a %s request separately',
    async (method) => {
      server.use(
        http[method](url, async ({ request }) =>
          HttpResponse.json({
            body: await request.json(),
            token: request.headers.get('x-token'),
          }),
        ),
      );

      const { data } = await api[method](
        url,
        { name: 'jetpack' },
        { headers: { 'x-token': 'abc' } },
      );

      expect(data).toEqual({ body: { name: 'jetpack' }, token: 'abc' });
    },
  );
});
