import { describe, it, expect, vi } from 'vitest';
import httpClient from './httpClient';
import { submitContact } from './contact';

vi.mock('./httpClient', () => ({
  default: { post: vi.fn() },
}));

describe('contact API', () => {
  it('posts the contact details to /users/add', async () => {
    httpClient.post.mockResolvedValue({ data: { id: 209 } });

    const result = await submitContact({ firstName: 'Maria', email: 'maria@example.com', birthday: '1995-06-12' });

    expect(httpClient.post).toHaveBeenCalledWith('/users/add', {
      firstName: 'Maria',
      email: 'maria@example.com',
      birthDate: '1995-06-12',
    });
    expect(result).toEqual({ id: 209 });
  });
});
