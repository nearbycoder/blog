---
title: "Copperwick"
summary: "An open-source budgeting app for macOS, Windows and Linux, written in Rust. It reads the statement files you download from your bank, keeps an encrypted ledger on your computer, and answers plain-English questions about your money, showing the database query behind each answer."
role: "Creator"
createdAt: "2026-12-01T02:41:46Z"
year: "2026"
stack:
  [
    "Rust",
    "Rune",
    "SQLCipher",
    "SQLite",
    "llama.cpp",
    "Hugging Face",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/copperwick-site/"
githubLink: "https://github.com/nearbycoder/copperwick"
image: "/images/projects/copperwick.webp"
imageAlt: "Copperwick's Overview for November 2026 in a macOS window. A banner reads: Sample. You're exploring sample data. Nothing here is real. Four cards show $4,214.37 spent, $5,717.87 income, $1,503.50 kept and a net worth of $461,135.13. Below them are a donut chart of spending led by Rent & mortgage, a bar chart of six months of cash flow, and the tops of the Budget and Coming up cards. The sidebar lists the app's screens, from Overview to Import."
imageCaption: "The Overview screen on macOS, with the sample household that comes with the app."
featured: false
accent: "amber"
draft: false
---

Copperwick is a budgeting app for people who'd rather not hand over their bank login. You import the statement files your bank lets you download, and it sorts the transactions into categories, compares them with your budget and shows where the money went. There's no account to create, and your ledger stays on your own computer in an encrypted database.

It's free and open source under the MIT license, and it runs on macOS, Windows and Linux. It's written in Rust, with [Rune](https://github.com/anomalyco/rune) (MIT) for the interface, [SQLCipher](https://github.com/sqlcipher/sqlcipher) (BSD-3-Clause) for the encrypted database and [llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT) for an optional language model, Qwen3 (Apache-2.0).

## What it does

- **Budgets.** Set a monthly limit for each category, or use envelopes: you assign your income to categories, and what's left in one carries over to the next month.
- **Reports.** See spending by category and merchant, trends and cash flow.
- **Net worth.** Add up your accounts, plus things you value yourself, such as a home or a car.
- **Bills and goals.** Copperwick spots payments that repeat on a steady schedule and lists the ones due in the next 31 days. It also tracks savings goals.
- **Your data.** Undo an edit or a whole import, and export your transactions as CSV or everything as JSON.

<figure><picture><source srcset="/images/projects/copperwick-budget-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/copperwick-budget.webp" alt="The Budget screen for November 2026, with Envelopes chosen over Monthly limits. Cards read Left to assign $17,517.92, Income this month $5,692.24 and Overspent last month $91.60. A table lists what's assigned, spent and available for categories under Home and Food, most with a progress bar. Utilities has $201.44 available. Home & garden and Restaurants are overspent, in red." width="1008" height="661" loading="lazy" /></picture><figcaption>An envelope budget, with the app's sample data.</figcaption></figure>

## Asking questions

Type a question such as “What did I spend on groceries in October vs September?” and Copperwick answers it from your ledger. Each answer shows the SQL it ran and lists matching transactions, so you can see where the number came from.

<figure><picture><source srcset="/images/projects/copperwick-ask-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/copperwick-ask.webp" alt="The Ask screen, with a question box and six example questions. Below, the groceries question is answered: You spent $427.07 on Groceries in October 2026. That's down $266.21 (-38%) from September 2026 ($693.28). A bar shows each month. How this was answered has a Read-only SQL tag, the line Understood by: Built-in question parser, a one-line plan and a SELECT query on qa_transactions." width="1008" height="658" loading="lazy" /></picture><figcaption>An answer from the sample data, with its plan and the first of its queries.</figcaption></figure>

A rule-based parser reads the question first, looking for dates, amounts and the names of your own categories, merchants and accounts. If it understands too little and you've downloaded a language model, the model reads the question instead. The model can only fill in a form (what to measure, which dates, which of your categories or merchants), and it never writes SQL.

Either way, Copperwick's own code writes the query and runs it on a separate connection that can't change anything. That connection is also set up to read only two views, one of your transactions and one of your accounts. A test in the repository tries ten statements that it has to refuse:

<figure><picture><source srcset="/images/projects/copperwick-read-only-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/copperwick-read-only.webp" alt="Rust code: a test named the_connection_cannot_write_or_read_other_tables. It opens a read-only connection and loops over ten SQL statements, among them DELETE FROM transactions, DROP TABLE transactions, PRAGMA query_only = OFF, ATTACH DATABASE and SELECT * FROM transactions, and asserts that each one fails." width="1080" height="789" loading="lazy" /></picture><figcaption>Most of the test, from <code>crates/cw-ask/src/exec.rs</code>.</figcaption></figure>

## Importing bank files

Copperwick reads CSV, TSV, OFX, QFX and QIF files. For a CSV file, it works out the columns, the date order and the number format, shows you a preview to correct, and remembers the layout for the next file like it. The importer is tested on 47 made-up exports that imitate banks and card issuers in eleven countries.

A review step comes before anything is saved. Rows that clearly repeat what's already in your ledger start unchecked. Money moving between two of your own accounts is matched as a transfer, so it doesn't count as spending.

<figure><picture><source srcset="/images/projects/copperwick-import-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/copperwick-import.webp" alt="The Review step for harbor-checking-november.csv. Cards read: 4 of 12 rows to import, 8 already imported and skipped as duplicates, 1 transfer matched with other accounts, and 2 categorized with 1 left to review. Four new rows are checked. The other eight are unchecked and tagged duplicate. A button reads Import 4 transactions." width="1008" height="648" loading="lazy" /></picture><figcaption>The review step for a sample checking account file.</figcaption></figure>

## Choosing categories

For each imported transaction, Copperwick tries four things in order:

1. A rule you wrote, such as “payee contains cafe”.
2. The category you've chosen for that merchant before.
3. The bank's own category, if the file has one that matches yours.
4. A small text classifier, if it's at least 60% sure.

The classifier runs on your computer and needs no download. It starts with 254 built-in examples and learns from the categories you choose, counting each choice four times as much as an example.

<figure><picture><source srcset="/images/projects/copperwick-categorizer-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/copperwick-categorizer.webp" alt="Two cards. Rules: a bank description containing FARMERS MARKET is set to Groceries and renamed Saturday Farmers Market, with 28 matches, and a payee containing cafe is set to Coffee, with 94. On-device categorizer: Learned from 798 of your choices. Every time you change a category, Copperwick remembers that merchant and gets better at similar ones. Nothing is sent anywhere. A button reads Re-check uncategorized." width="508" height="380" loading="lazy" /></picture><figcaption>Two rules and the classifier's status, with sample data.</figcaption></figure>

## Encryption and network use

The ledger is always encrypted, with AES-256. By default, a random key is kept in your system's credential store, such as the macOS Keychain, or in a file beside the ledger if that isn't available. You can set a passphrase instead. The key is then derived from it each time you unlock the ledger and isn't stored, so a forgotten passphrase can't be recovered.

The app itself goes online for two things:

- **Update checks.** These are on by default. When your ledger opens, Copperwick asks its website for a signed file that describes the latest version. The request carries the app's version number and nothing from your ledger. If there's a new version, a button opens the download page in your browser.
- **Language models.** These are downloaded only if you ask. A Qwen3 model (0.6 to 2.5 GB) comes from Hugging Face, and its SHA-256 checksum has to match before the app uses it.

<figure><picture><source srcset="/images/projects/copperwick-updates-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/copperwick-updates.webp" alt="The About section of Settings: Copperwick 1.1.0, Free and open source (MIT). Check for updates is switched on, with the note: One small request to GitHub when Copperwick opens, for a signed list of the latest version. No data about you or your money is sent. Turn off to make Copperwick fully silent. Other buttons are View source, Report a bug and Check now." width="1008" height="243" loading="lazy" /></picture><figcaption>The update switch in Settings. With it off, the app goes online only when you ask it to.</figcaption></figure>

## How it's built

The code is a Rust workspace, with separate crates for the ledger, bank files, questions, the language model and the update check. The interface on top is written with Rune, which [Pointer](/projects/pointer/) and [Unbind](/projects/unbind-dev/) also use. An edit changes a copy of the ledger in memory first, so the screen updates right away, and a background thread saves it to the database. On every push, GitHub Actions runs the tests and draws the app's screens in light and dark on macOS, Windows and Linux.

## How it was made

The 43 commits are dated November 30 and December 1, 2026. The encrypted ledger and the question parser came first, then the app's screens and the importer, then UI tests, installers and CI. Version 1.0.0 was a pre-release on December 1. Version 1.1.0, the same day, made Copperwick free and open source and removed its trial, license activation and checkout service. Of the 43 commits, 32 name Claude Opus 5.5 as a co-author.

## Try it

Download the file for your system from the [latest release](https://github.com/nearbycoder/copperwick/releases/latest):

- **macOS 12 or later:** `Copperwick-macos-universal.dmg`
- **Windows 10 or later (64-bit):** `Copperwick-windows-x64-setup.exe`, or the portable zip
- **Linux (x86-64, glibc 2.35 or later):** the AppImage or the `.deb`

The builds are unsigned, and the README has the [steps for the first launch](https://github.com/nearbycoder/copperwick#first-launch-of-an-unsigned-build). On the welcome screen, **Explore with sample data** opens 18 months of a fictional household's transactions, so you can look around before importing your own. The website's built files and the signed update file are in [copperwick-site](https://github.com/nearbycoder/copperwick-site).

[Browse the source on GitHub](https://github.com/nearbycoder/copperwick). The creation date shown here is the GitHub repository's UTC creation date. The screenshots come from the repository's docs, show its made-up sample data and are cropped for this page. The cover is the app's window on macOS, and the app rendered the others itself, in light and dark versions that follow this site's theme.
