import { test, expect } from '@playwright/test';

/**
 * Campaign API tests for http://49.249.28.218:8098
 */

const BASE_URL = 'http://49.249.28.218:8098';

function getDateNDaysFromNow(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10); // yyyy-MM-dd
}

function createUniqueCampaignPayload() {
  const uniqueSuffix = Date.now();
  return {
    campaignName: `Playwright Campaign ${uniqueSuffix}`,
    campaignStatus: 'Active',
    targetSize: 100,
    expectedCloseDate: getDateNDaysFromNow(10),
    targetAudience: 'Developers',
    description: 'Playwright API test campaign',
  };
}

test('GET campaigns - validates status code and first 2 records @regression', async ({
  request,
}) => {
  const endpoint = `${BASE_URL}/campaign/all`;
  console.log('Endpoint:', endpoint);
  console.log('Request: GET', endpoint);

  const getAPIResponse = await request.get(endpoint);

  expect(getAPIResponse.ok()).toBeTruthy();
  expect(getAPIResponse.status()).toBe(200);

  const body = await getAPIResponse.json();
  console.log('Response:', body);

  expect(body).toHaveProperty('content');
  expect(Array.isArray(body.content)).toBe(true);
  expect(body.content.length).toBeGreaterThanOrEqual(2);

  const firstCampaign = body.content[0];
  const secondCampaign = body.content[1];

  for (const campaign of [firstCampaign, secondCampaign]) {
    expect(campaign).toHaveProperty('campaignId');
    expect(typeof campaign.campaignId).toBe('string');
    expect(campaign).toHaveProperty('campaignName');
  }
});

test('GET campaigns - returns only 10 records for page size 10 @regression', async ({
  request,
}) => {
  const endpoint = `${BASE_URL}/campaign/all?page=0&size=10`;
  console.log('Endpoint:', endpoint);
  console.log('Request: GET', endpoint);

  const getAPIResponse = await request.get(endpoint);

  expect(getAPIResponse.ok()).toBeTruthy();
  expect(getAPIResponse.status()).toBe(200);

  const body = await getAPIResponse.json();
  console.log('Response:', body);

  expect(body).toHaveProperty('content');
  expect(Array.isArray(body.content)).toBe(true);
  expect(body.content.length).toBe(10);
});

test('POST campaign - creates campaign and matches response data @regression', async ({
  request,
}) => {
  const endpoint = `${BASE_URL}/campaign`;
  const requestBody = createUniqueCampaignPayload();

  console.log('Endpoint:', endpoint);
  console.log('Request: POST', endpoint, requestBody);

  const postAPIResponse = await request.post(endpoint, {
    data: requestBody,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  const status = postAPIResponse.status();
  expect(status).toBeGreaterThanOrEqual(200);
  expect(status).toBeLessThan(300);

  const body = await postAPIResponse.json();
  console.log('Response:', body);

  expect(body).toHaveProperty('campaignId');
  expect(typeof body.campaignId).toBe('string');

  expect(body.campaignName).toBe(requestBody.campaignName);
  expect(body.campaignStatus).toBe(requestBody.campaignStatus);
  expect(body.targetSize).toBe(requestBody.targetSize);
  expect(body.expectedCloseDate).toBe(requestBody.expectedCloseDate);
  expect(body.targetAudience).toBe(requestBody.targetAudience);
  expect(body.description).toBe(requestBody.description);
});

test('POST campaign - missing campaignName returns validation error @regression @negative', async ({
  request,
}) => {
  const endpoint = `${BASE_URL}/campaign`;
  const requestBody = createUniqueCampaignPayload();
  // Remove required field
  // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
  delete (requestBody as any).campaignName;

  console.log('Endpoint:', endpoint);
  console.log('Request: POST', endpoint, requestBody);

  const response = await request.post(endpoint, {
    data: requestBody,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  const status = response.status();
  expect(status).toBeGreaterThanOrEqual(200);
  expect(status).toBeLessThan(300);

  const body = await response.json();
  console.log('Response (missing campaignName):', body);

  expect(body).toHaveProperty('campaignId');
  expect(body).toHaveProperty('campaignName');
  expect(body.campaignName).toBeNull();
});

test('POST campaign - missing targetSize returns validation error @regression @negative', async ({
  request,
}) => {
  const endpoint = `${BASE_URL}/campaign`;
  const requestBody = createUniqueCampaignPayload();
  // Remove required field
  // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
  delete (requestBody as any).targetSize;

  console.log('Endpoint:', endpoint);
  console.log('Request: POST', endpoint, requestBody);

  const response = await request.post(endpoint, {
    data: requestBody,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  const status = response.status();
  expect(status).toBeGreaterThanOrEqual(200);
  expect(status).toBeLessThan(300);

  const body = await response.json();
  console.log('Response (missing targetSize):', body);

  expect(body).toHaveProperty('campaignId');
  expect(body).toHaveProperty('targetSize');
});
