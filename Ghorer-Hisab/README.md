# 🏠 Ghorer Hisab | ঘরের হিসাব

**A Bengali household expense management web application.**

Ghorer Hisab simplifies monthly shared household expenses for four members. It automatically divides common expenses and combines each member's share with their individual rent.

## Live demo

[Visit Ghorer Hisab](https://ghorer-hisab.vercel.app) (existing hosted version; availability and version not verified).

## Features

- Add, edit and delete common household expenses.
- Record additional expenses and notes.
- Automatically divide shared costs among four members, with rounding adjustment.
- Manage each member's name and individual rent.
- Calculate individual payable amounts and the household grand total.
- Save monthly records in browser localStorage and reopen previous saved months.
- Start a new month using existing names and rent amounts, with shared expenses reset.
- Export an expense report as a PNG image.
- Bengali interface, BDT currency and Bengali numerals.

## How it works

| Calculation | Formula |
| --- | --- |
| Shared expenses | Listed expenses + additional expenses |
| Member share | Shared expenses ÷ 4 (adjusted for rounding) |
| Individual total | Individual rent + allocated share |
| Grand total | All individual rents + shared expenses |

## Technology

React 19.2.6, JavaScript, HTML5, CSS3, Web Storage API and Canvas API.

This repository contains a standalone, bundled HTML build rather than the original unbundled React source tree. No package installation or build step is required to run the supplied file.

## Run locally

1. Download [index.html](index.html) using GitHub's Download raw file option.
2. Open it in a modern browser.
3. Replace the sample values with your own information and click the save button.

Alternatively, serve the folder using a local static web server.

## Data and privacy

The public build contains fictional member labels and illustrative expense amounts instead of the original private records. Saved data stays in the current browser's localStorage; the app does not provide an account system or cloud synchronization. Clearing browser storage may remove saved records. LocalStorage is not encrypted storage. Avoid entering sensitive information on shared devices.

## Project structure

```text
Ghorer-Hisab/
├── index.html    # Standalone runnable application
└── README.md     # Project overview and usage
```

## Developer

[Istiaque Ahmed Rohit](https://github.com/istiaque-ahmed-2026)

