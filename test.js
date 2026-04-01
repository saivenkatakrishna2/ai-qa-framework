const { generateTestCases } = require("./src/generator/testGenerator");
const { runTestCases } = require("./src/executor/testRunner");
const { generateReport } = require("./src/reporter/reportBuilder");

const feature = `
  SauceDemo login page at https://www.saucedemo.com
  - Has a username field
  - Has a password field
  - Has a Login button
  - Valid credentials: username = standard_user, password = secret_sauce
  - Shows error message for invalid credentials
  - Shows error message for empty fields
`;

async function main() {
  const testCases = await generateTestCases(feature);
  const results = await runTestCases(testCases);
  const reportPath = generateReport(results);

  console.log("\n📊 RESULTS SUMMARY:");
  console.log("====================");
  results.forEach((r) => {
    console.log(`${r.status === "pass" ? "✅" : "❌"} [${r.type}] ${r.name}`);
    if (r.errorMessage) console.log(`   ↳ ${r.errorMessage}`);
  });

  console.log(`\n🌐 Open your report: open ${reportPath}`);
}

main();