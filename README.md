# 🤖 AI-Powered QA Framework

An intelligent test automation framework that uses **Claude AI** to automatically generate test cases from plain English feature descriptions, then executes them in a real browser using **Playwright** — with a beautiful HTML report and full CI/CD integration.

![CI/CD Pipeline](https://github.com/saivenkatakrishna2/ai-qa-framework/actions/workflows/qa-pipeline.yml/badge.svg)

---

## 🎯 What It Does

1. **You describe a feature** in plain English
2. **Claude AI generates** comprehensive test cases covering happy path, edge cases, and boundary conditions
3. **Playwright executes** every test case automatically in a real browser
4. **HTML report** is generated with pass/fail status and screenshots for every test
5. **GitHub Actions** runs the entire pipeline automatically on every push

---

## 🏗️ Architecture
```
Feature Description (plain English)
        ↓
Claude AI (claude-sonnet) — generates structured JSON test cases
        ↓
Playwright — executes tests in headless Chromium browser
        ↓
HTML Report — pass/fail results with embedded screenshots
        ↓
GitHub Actions — runs automatically on every push to main
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| Claude API (Sonnet) | AI test case generation |
| Playwright | Browser automation |
| Node.js | Runtime |
| GitHub Actions | CI/CD pipeline |

---

## 📊 Sample Report Output

The framework generates a professional HTML report with:
- ✅ Summary cards showing Total / Passed / Failed counts
- 🏷️ Color coded test type badges (happy_path, edge_case, boundary)
- 📸 Screenshots captured for every test case
- ❌ Error messages for any failing tests

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Anthropic API key from [console.anthropic.com](https://console.anthropic.com)

### Installation
```bash
# Clone the repo
git clone https://github.com/saivenkatakrishna2/ai-qa-framework.git
cd ai-qa-framework

# Install dependencies
npm install

# Install Playwright browser
npx playwright install chromium

# Add your API key
echo "ANTHROPIC_API_KEY=your_key_here" > .env
```

### Run the framework
```bash
node test.js
```

### View the report
```bash
open tests/generated/report.html
```

---

## 📁 Project Structure
```
ai-qa-framework/
├── src/
│   ├── generator/
│   │   └── testGenerator.js    # Claude AI test case generation
│   ├── executor/
│   │   └── testRunner.js       # Playwright browser automation
│   └── reporter/
│       └── reportBuilder.js    # HTML report generation
├── tests/
│   └── generated/              # Screenshots + HTML report output
├── .github/
│   └── workflows/
│       └── qa-pipeline.yml     # GitHub Actions CI/CD
├── test.js                     # Main entry point
└── README.md
```

---

## 💡 How to Test a Different Feature

Open `test.js` and replace the `feature` description with anything you want to test:
```javascript
const feature = `
  Your app's feature description here
  - List the key functionality
  - Include valid test data
  - Mention expected behaviors
`;
```

Claude will automatically generate new test cases for it!

---

## 🔄 CI/CD Pipeline

Every push to `main` automatically:
1. Spins up a fresh Ubuntu environment
2. Installs all dependencies
3. Runs the full AI QA framework
4. Uploads the HTML report as a downloadable artifact

---

## 📈 Key Metrics

- ⚡ Generates 8 test cases in under 10 seconds
- 🎯 Covers happy path, edge cases, and boundary conditions automatically
- 📸 Screenshot captured for every single test
- 🔁 Fully automated via CI/CD — zero manual intervention needed