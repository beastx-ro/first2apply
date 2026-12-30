# SEO and AEO plan

Written 2026-12-30. AEO means getting recommended by AI assistants like ChatGPT, Gemini, Perplexity and Claude.

**In short:** search won't bring f2a many new people in the next 6 months. It does catch people who already heard about us. So we do five small jobs here, and spend the rest of the time getting people to talk about f2a.

Exact traffic numbers and exports are in `private/`, which git ignores because this repo is public.

## What we found

- **Almost all Google clicks come from people searching for our name.** The blog brings about 1%.
- **The searches that fit f2a are tiny.** The bigger ones belong to LinkedIn and to companies with far more reach. Details in [questions](./questions.md).
- **AI assistants can read the site,** but send only a few visits. They also rely on what other sites say about us, and some of that is wrong.
- **The summer 2026 articles didn't work.** They're generic, and some promise "instant" or "real-time" alerts, which f2a doesn't have.

**Message:** apply early without checking job boards all day. Speed is why people want f2a, and not having to do it by hand is how they get it. [41% of applications arrive in the first 48 hours](https://www.stlouisfed.org/on-the-economy/2017/november/how-quickly-people-apply-jobs), so a scan every 30 to 60 minutes is early enough. We never say "instant".

## The five jobs

### 1. Deploy the homepage fixes

Already committed: crawlable FAQ, corrected claims, `robots.txt` and `llms.txt`.

- [ ] Check that the 13 job boards in the FAQ and `llms.txt` work for real users
- [ ] Deploy

### 2. Fill in the GitHub page

- [ ] Description: "Open source desktop app that checks LinkedIn, Indeed, Dice and other job boards and alerts you about new jobs"
- [ ] Topics: `job-search`, `job-alerts`, `job-scraper`, `job-search-automation`, `linkedin-jobs`, `indeed`, `electron`

### 3. Correct what other sites say

- [ ] AlternativeTo: price, description, platforms
- [ ] Product Hunt: user count, price, description

### 4. Reviews page

For people who google "first2apply reviews" or "first2apply legit".

- [ ] Real stories from users, with links to the originals
- [ ] Ask before using someone's name
- [ ] Say who f2a isn't for

### 5. The 7-day test

Mainly for videos and posts. The guide comes almost for free afterwards.

- [ ] Run the same job search through LinkedIn, Indeed, Dice and Glassdoor alerts, and through f2a
- [ ] For each job, note when it was posted (if shown), when each alert came and when f2a found it
- [ ] Count missed jobs, duplicates and irrelevant ones
- [ ] Publish the method and results, including where f2a does worse
- [ ] Rewrite the instant alerts article as "How to get job alerts from several job boards in one place", using the results

## Also fix

- [ ] Articles with false speed claims: correct or remove them. Start with the 15-minute rule, best day of the week, instant job alerts, job board aggregators and "move beyond job boards"

## How we check it

Every 3 months, ask ChatGPT, Gemini, Perplexity and Claude, each in a new chat with memory off and web search on:

1. Which app checks several job boards for me automatically?
2. How can I get notified about new jobs within an hour?
3. Can ChatGPT check job boards for me, or should I use another tool?
4. Is First 2 Apply legit, and is it worth it?

Note whether we're mentioned, whether we're recommended and whether the facts are right.

What counts is **signups and paying customers by source**, which needs "Where did you hear about us?" at signup.

**Look at this again at the end of April 2027.** Only do more SEO if something here clearly worked.

## Rules

- Every claim about f2a has to match the table in the [marketing README](../README.md#what-we-can-and-cant-claim).
- No made-up numbers, reviews or experts.

## Not now

- Changing the homepage headline: first ask paying users what they were trying to do and what they used before
- A guide to automating your job search without auto-applying
- A page comparing f2a with the alternatives
- Merging and redirecting the other summer articles
- One page per job board
- A "When are jobs really posted?" study: the privacy policy doesn't seem to mention using aggregated data
- More generic articles, or another writer
