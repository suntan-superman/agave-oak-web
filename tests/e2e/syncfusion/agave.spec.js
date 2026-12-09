import { test, expect } from '@playwright/test';

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
tomorrow.setHours(14, 0, 0, 0);
const booking = {
  id: 'pw-sfqa-agave-availability', venueAreaId: 'agave_room', venueAreaLabel: 'Agave Room',
  status: 'confirmed', publicTitle: 'PW-SFQA Agave Event', partySize: 18,
  startTime: tomorrow.toISOString(), endTime: new Date(tomorrow.getTime() + 2 * 60 * 60 * 1000).toISOString(),
};
const areas = [
  { id: 'main_dining_room', label: 'Main Dining Room' },
  { id: 'agave_room', label: 'Agave Room' },
  { id: 'oak_patio', label: 'Oak Patio' },
];
let submissions = [];

async function mockVenueApi(page) {
  submissions = [];
  await page.route('https://merxus-ai-backend-215800813926.us-central1.run.app/api/public/venues/**', async (route) => {
    const headers = { 'access-control-allow-origin': 'http://127.0.0.1:4181', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-allow-headers': 'content-type' };
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    const url = new URL(route.request().url());
    if (url.pathname.endsWith('/config')) return route.fulfill({ headers, json: { venueAreas: areas, operatingHours: { default: { open: '09:00', close: '22:00' } } } });
    if (url.pathname.endsWith('/availability')) {
      const areaId = url.searchParams.get('venueAreaId');
      return route.fulfill({ headers, json: { items: !areaId || areaId === booking.venueAreaId ? [booking] : [] } });
    }
    if (url.pathname.endsWith('/event-requests') && route.request().method() === 'POST') {
      submissions.push(route.request().postDataJSON());
      return route.fulfill({ status: 201, headers, json: { requestId: 'pw-sfqa-agave-request', status: 'requested' } });
    }
    return route.fulfill({ status: 404, headers, json: { error: 'Unexpected fixture request' } });
  });
}

test('Agave public availability Scheduler renders and navigates events and venue resources @smoke', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await mockVenueApi(page);
  await page.addInitScript(date => { localStorage.setItem('agaveOakAvailabilityCalendar.selectedDate', date); localStorage.setItem('agaveOakAvailabilityCalendar.view', 'Week'); }, tomorrow.toISOString());
  await page.goto('/tests/e2e/syncfusion/agave-fixture.html', { waitUntil: 'domcontentloaded' });
  const scheduler = page.locator('.e-schedule');
  await expect(scheduler).toBeVisible();
  await expect(scheduler.locator('.e-appointment').filter({ hasText: 'PW-SFQA Agave Event' })).toBeVisible();
  const dateRange = scheduler.locator('.e-date-range');
  const initialRange = await dateRange.innerText();
  await scheduler.getByRole('button', { name: 'Next' }).click();
  await expect(dateRange).not.toHaveText(initialRange);
  await scheduler.getByRole('button', { name: 'Previous' }).click();
  await expect(dateRange).toHaveText(initialRange);
  await scheduler.getByRole('button', { name: 'Today' }).click();
  await expect.poll(() => scheduler.evaluate(element => element.ej2_instances[0].selectedDate.toDateString()))
    .toBe(await page.evaluate(() => new Date().toDateString()));
  await scheduler.getByRole('button', { name: 'Month' }).click();
  await expect(scheduler.locator('.e-month-view')).toBeVisible();
  await scheduler.getByRole('button', { name: 'Agenda' }).click();
  await expect(scheduler.locator('.e-table-wrap.e-agenda-view')).toBeVisible();
  await page.getByLabel('Venue space').selectOption('oak_patio');
  await expect(scheduler.locator('.e-appointment').filter({ hasText: 'PW-SFQA Agave Event' })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('Agave event request DatePicker and TimePicker bind selected values and validate submission @smoke', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await mockVenueApi(page);
  await page.goto('/tests/e2e/syncfusion/agave-fixture.html', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Request Private Event' }).click();
  const dialog = page.getByRole('dialog', { name: 'Request private event' });
  await expect(dialog.getByRole('heading', { name: 'Tell us about your event' })).toBeVisible();
  const submit = dialog.getByRole('button', { name: 'Submit Event Request' });
  await expect(submit).toBeDisabled();
  const requestedDate = dialog.getByPlaceholder('Choose event date');
  await requestedDate.click();
  const popup = page.locator('.e-datepicker.e-popup.e-popup-open');
  await expect(popup).toBeVisible();
  await popup.locator('.e-next').click();
  await popup.locator('td:not(.e-disabled):not(.e-other-month) .e-day').first().click();
  await expect(requestedDate).not.toHaveValue('');
  const [month, day, year] = (await requestedDate.inputValue()).split('/').map(Number);
  const chosenDate = [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');
  const start = dialog.getByPlaceholder('Choose start time');
  await start.fill('10:00 AM');
  await start.press('Enter');
  const end = dialog.getByPlaceholder('Choose end time');
  await end.fill('11:30 AM');
  await end.press('Enter');
  await dialog.getByLabel('Full name').fill('PW-SFQA Agave Test Contact');
  await dialog.getByLabel('Phone').fill('(661) 555-0142');
  await dialog.getByLabel('Event type').selectOption({ label: 'Wedding' });
  await dialog.getByLabel('Venue area').selectOption('agave_room');
  await dialog.getByLabel(/Estimated guest count/).fill('24');
  await expect(submit).toBeEnabled();
  await submit.click();
  await expect(page.getByText('Your event request has been received.')).toBeVisible();
  expect(submissions).toHaveLength(1);
  expect(submissions[0]).toMatchObject({ requestedDate: chosenDate, startTime: '10:00', endTime: '11:30', venueAreaId: 'agave_room', estimatedGuestCount: '24', source: 'agave_oak_website' });
  expect(errors).toEqual([]);
});
