import { test, expect, TestInfo } from '@playwright/test';

const apiBaseUrl = 'https://jsonplaceholder.typicode.com';

type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

async function attachJsonResponse(
  testInfo: TestInfo,
  name: string,
  responseBody: unknown,
): Promise<void> {
  await testInfo.attach(name, {
    body: JSON.stringify(responseBody, null, 2),
    contentType: 'application/json',
  });
}

test.describe('JSONPlaceholder API', () => {
  test('Given the API is available, when GET /posts/1 is sent, then post 1 is returned', async ({
    request,
  }, testInfo) => {
    const response = await request.get(`${apiBaseUrl}/posts/1`);

    expect(response.status()).toBe(200);
    const post: Post = await response.json();
    expect(post).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    });
    await attachJsonResponse(testInfo, 'GET-post-1-response.json', post);
  });

  test('Given the API is available, when POST /posts is sent, then a created post is returned', async ({
    request,
  }, testInfo) => {
    const payload = {
      title: 'API test post',
      body: 'Created by the Playwright API suite',
      userId: 1,
    };
    const response = await request.post(`${apiBaseUrl}/posts`, { data: payload });

    expect(response.status()).toBe(201);
    const post = await response.json();
    expect(post).toMatchObject({ ...payload, id: 101 });
    await attachJsonResponse(testInfo, 'POST-created-post-response.json', post);
  });

  test('Given the API is available, when PUT /posts/1 is sent, then the post is replaced', async ({
    request,
  }, testInfo) => {
    const payload: Post = {
      id: 1,
      userId: 1,
      title: 'API test replacement',
      body: 'Complete replacement payload',
    };
    const response = await request.put(`${apiBaseUrl}/posts/1`, { data: payload });

    expect(response.status()).toBe(200);
    const post = await response.json();
    expect(post).toMatchObject(payload);
    await attachJsonResponse(testInfo, 'PUT-replaced-post-response.json', post);
  });

  test('Given post 1 exists, when PATCH /posts/1 updates its title, then other fields remain', async ({
    request,
  }, testInfo) => {
    const originalResponse = await request.get(`${apiBaseUrl}/posts/1`);
    expect(originalResponse.status()).toBe(200);
    const originalPost: Post = await originalResponse.json();
    const patch = { title: 'API test partial update' };
    const response = await request.patch(`${apiBaseUrl}/posts/1`, { data: patch });

    expect(response.status()).toBe(200);
    const post = await response.json();
    expect(post).toMatchObject({
      id: originalPost.id,
      userId: originalPost.userId,
      title: patch.title,
      body: originalPost.body,
    });
    await attachJsonResponse(testInfo, 'PATCH-updated-post-response.json', post);
  });
});
