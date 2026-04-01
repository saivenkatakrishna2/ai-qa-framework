const { chromium } = require("playwright");

async function runTestCases(testCases) {
  const browser = await chromium.launch({ headless: false }); // headless: false so you can WATCH it run
  const results = [];

  console.log(`🚀 Running ${testCases.length} test cases in browser...\n`);

  for (const testCase of testCases) {
    const context = await browser.newContext();
    const page = await context.newPage();
    let status = "pass";
    let errorMessage = "";

    console.log(`▶️  Running: ${testCase.name}`);

    try {
      for (const step of testCase.steps) {
        await executeStep(page, step);
      }

      // Verify expected result
      const passed = await verifyExpected(page, testCase.expected);
      if (!passed) {
        status = "fail";
        errorMessage = `Expected: ${testCase.expected}`;
      }
    } catch (err) {
      status = "fail";
      errorMessage = err.message;
    }

    // Take screenshot
    const screenshotPath = `tests/generated/${testCase.name.replace(/\s+/g, "_")}.png`;
    await page.screenshot({ path: screenshotPath });

    results.push({
      name: testCase.name,
      type: testCase.type,
      status,
      errorMessage,
      screenshotPath,
    });

    console.log(`   ${status === "pass" ? "✅ PASS" : "❌ FAIL"} — ${testCase.name}`);
    await context.close();
  }

  await browser.close();
  console.log("\n✅ All tests completed!\n");
  return results;
}

async function executeStep(page, step) {
  const s = step.toLowerCase();

  if (s.includes("navigate to")) {
    const url = step.match(/https?:\/\/[^\s'"]+/)?.[0];
    if (url) await page.goto(url);

  } else if (s.includes("enter") && s.includes("username")) {
    if (s.includes("empty") || s.includes("leave")) return;
    const value = step.match(/'([^']+)'/)?.[1] || "";
    await page.fill('[data-test="username"]', value);

  } else if (s.includes("enter") && s.includes("password")) {
    if (s.includes("empty") || s.includes("leave")) return;
    const value = step.match(/'([^']+)'/)?.[1] || "";
    await page.fill('[data-test="password"]', value);

  } else if (s.includes("enter only spaces") && s.includes("username")) {
    await page.fill('[data-test="username"]', "   ");

  } else if (s.includes("enter only spaces") && s.includes("password")) {
    await page.fill('[data-test="password"]', "   ");

  } else if (s.includes("click login") || s.includes("click the login")) {
    await page.click('[data-test="login-button"]');
    await page.waitForTimeout(1000);
  }
}

async function verifyExpected(page, expected) {
  const e = expected.toLowerCase();

  if (e.includes("redirected to") || e.includes("inventory") || e.includes("products page")) {
    return page.url().includes("inventory");

  } else if (e.includes("error message")) {
    const error = page.locator('[data-test="error"]');
    return await error.isVisible();
  }

  return true;
}

module.exports = { runTestCases };