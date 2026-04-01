const Anthropic = require("@anthropic-ai/sdk");
require("dotenv").config();

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function generateTestCases(featureDescription) {
  console.log("🤖 Sending feature description to Claude...\n");

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2048,
    messages: [
      {
        role: "user",
        content: `You are a senior QA engineer. Generate test cases for the following feature.

Feature Description:
${featureDescription}

Return ONLY a valid JSON array with a maximum of 8 test cases. No explanation, no markdown, no backticks.
Each test case must have exactly these fields:
- "name": short test case title
- "type": one of "happy_path", "edge_case", or "boundary"
- "steps": array of plain English step strings
- "expected": expected result string

Example format:
[
  {
    "name": "Valid login with correct credentials",
    "type": "happy_path",
    "steps": ["Navigate to login page", "Enter valid username", "Enter valid password", "Click login button"],
    "expected": "User is redirected to the inventory page"
  }
]`,
      },
    ],
  });

  const rawText = response.content[0].text;

  try {
    const testCases = JSON.parse(rawText);
    console.log(`✅ Claude generated ${testCases.length} test cases!\n`);
    return testCases;
  } catch (err) {
    console.error("❌ Failed to parse Claude response:", rawText);
    throw err;
  }
}

module.exports = { generateTestCases };