import { expect, test } from '@playwright/test';

test('grade 4 exposes twenty forms and all three companion levels', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Select Grade').selectOption('4');
  await expect(page.locator('#practiceTest option')).toHaveCount(20);
  for (const [number, difficulty] of [[11, 'Easy'], [13, 'Medium'], [18, 'Hard']] as const) await expect(page.locator('#practiceTest option').filter({ hasText: `Test ${number} (Original · ${difficulty})` })).toHaveCount(1);
});
for (let form = 11; form <= 20; form++) {
  test(`all visible question scaffolds and listening media load in Grade 4 Test ${form}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const [subject, type, count] of [['math', 'cat', 31], ['math', 'pt', 5], ['ela', 'cat', 30], ['ela', 'pt', 2]] as const) {
      await page.goto(`/test?grade=4&subject=${subject}&type=${type}&test=${form}&attempt=expanded-${form}-${subject}-${type}`);
      const dots = page.locator('.tds-progress-dots .tds-dot');
      await expect(dots).toHaveCount(count);
      // Inspect every visible item, including all custom response types.
      for (let index = 0; index < count; index++) {
        await dots.nth(index).click({ force: true });
        await expect(page.locator('.tds-question-text')).not.toBeEmpty();
        if (subject === 'ela' && type === 'cat' && [21, 24].includes(index)) {
          await page.locator('audio').evaluate((audio: HTMLAudioElement) => audio.load());
          await expect.poll(() => page.locator('audio').evaluate((audio: HTMLAudioElement) => audio.readyState)).toBeGreaterThanOrEqual(1);
          await expect(page.locator('.tds-passage-body')).not.toBeEmpty();
        }
      }
    }
    expect(errors).toEqual([]);
  });
}

test("filters by difficulty and launches a new form",async({page})=>{
  await page.goto("/");
  for(const [level,first] of [["easy","2"],["medium","4"],["hard","5"]]){
    await page.locator("#difficulty").selectOption(level);
    await expect(page.locator("#practiceTest")).toHaveValue(first);
    const labels=await page.locator("#practiceTest option").allTextContents();
    expect(labels.every(label=>label.toLowerCase().includes(level))).toBe(true);
  }
  await page.locator("#practiceTest").selectOption("20");
  await page.getByText("Mathematics — Performance Task").click();
  await expect(page).toHaveURL(/test=20/);
  await expect(page.locator(".tds-question-text")).toContainText("East wall");
});

test("hundred grid and mosaic table fit the workspace",async({page})=>{
  await page.setViewportSize({width:900,height:700});
  await page.goto("/test?grade=4&subject=math&type=cat&test=19&attempt=grid19");
  await page.locator(".tds-progress-dots .tds-dot").nth(14).click({force:true});
  const grid=page.locator(".shade-grid");
  await expect(grid.locator("button")).toHaveCount(100);
  expect(await grid.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
  await grid.locator("button").last().click();
  await page.reload();
  await expect(grid.locator("button").last()).toHaveClass(/filled/);
  await page.goto("/test?grade=4&subject=math&type=pt&test=20&attempt=table20");
  const table=page.locator(".stimulus-table");
  await expect(table).toContainText("Height (ft)");
  expect(await table.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
});
