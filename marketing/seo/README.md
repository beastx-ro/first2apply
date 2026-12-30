# SEO and AEO plan

Written 2026-12-30. AEO means getting recommended by AI assistants like ChatGPT, Gemini, Perplexity and Claude.

**Goal:** be a correct, recommended answer when someone asks how to get job alerts from several job boards.

SEO is the side bet. Videos stay the main one.

Exact traffic numbers and the Search Console exports are in `private/`, which git ignores because this repo is public.

## What we found

1. **Almost all Google clicks come from people who already know our name.** Search picks up interest that starts somewhere else.
2. **The blog brings about 1% of Google clicks.** Google does show the articles, but for few searches, and hardly anyone clicks.
3. **The summer 2026 articles didn't work.** They're short, generic and have no data or sources. Several promise "instant" or "real-time" alerts, which f2a doesn't have.
4. **There is one real opening.** Google shows us around positions 3-8 for questions like "which app alerts me first for new jobs". Hardly anyone clicks yet, and some of these searches look automated, so it's a test.
5. **AI crawlers can read the site.** Nothing is blocked. AI assistants send a few visits, not many.
6. **Other sites describe us badly.** User counts and prices differ between listings, and a competitor has its own review and "alternatives" pages about us.

## Done

In the repo, not deployed yet:

- [x] FAQ answers are in the page HTML, so crawlers can read them
- [x] FAQ covers the supported job boards and how often we scan
- [x] Homepage no longer says "instant", "unlimited" or "400%"
- [x] `robots.txt` lists both sitemaps
- [x] Short `llms.txt`

## Plan

### 1. Before anything new

- [ ] Check that the 13 job boards in the FAQ and `llms.txt` work for real users
- [ ] Deploy the changes above
- [ ] Add the site to Bing Webmaster Tools (it can import from Search Console)
- [ ] Ask the 10 questions below once, to have a starting point
- [ ] Add "Where did you hear about us?" at signup, with "AI assistant" as an option

### 2. Rewrite the instant alerts article

Answers: "What's the fastest way to get job alerts from several job sites?"

- Give the short answer first.
- Compare the real options: each board's own alerts, other tools, f2a.
- Say how often each one checks, with a source and the date we checked.
- Say what f2a can't do: 30 minutes at best, and the computer has to be on.
- Add real screenshots.

### 3. Clean up the summer articles

| Article                              | What to do                                                  |
| ------------------------------------ | ----------------------------------------------------------- |
| Instant job alerts across 10+ sites  | Rewrite (step 2)                                            |
| Job board aggregators                | Merge into the alerts article                               |
| Which job board is best              | Merge into the alerts article                               |
| Best time to apply                   | Rewrite as one honest guide on timing                       |
| The 15-minute rule                   | Merge into the timing guide                                 |
| Best day of the week to apply        | Merge into the timing guide                                 |
| Reverse-engineer the job description | Keep for now, then merge the useful parts of the next three |
| Stop spray and pray                  | Merge into the one above                                    |
| 3-tier job search strategy           | Merge into the one above                                    |
| Quality score checklist              | Merge into the one above                                    |
| Hidden job market                    | Remove                                                      |
| Move beyond job boards               | Remove                                                      |
| Corporate career portals             | Remove                                                      |

- Keep the URL of the article we rewrite, and redirect the merged ones to it.
- Removed articles only get a redirect if there's a page that really covers the same thing.
- The timing guide has to say that applying early only helps with some companies ([research](../reddit-research.md)).

### 4. Two pages that help people choose

- [ ] **Reviews:** real stories from users, with links to the originals. Ask before using someone's name.
- [ ] **f2a and the alternatives:** what each tool is good at, and when f2a is the wrong choice. Date every fact about a competitor.

### 5. Fix what other sites say

- [ ] AlternativeTo: price, description, platforms
- [ ] Product Hunt: user count, price, description
- [ ] Ask sites that list job search tools to include us

### 6. One study from our own data

"When are jobs really posted?" It's something others could link to and quote.

- [ ] Check the privacy policy first. A quick search found no mention of using aggregated data.
- [ ] Only publish totals, never anything about one user.
- [ ] We know when f2a found a job, not always when it was posted. Say so.

## How we measure it

Once a month, ask ChatGPT, Gemini, Perplexity and Claude these questions in a new chat with memory off:

1. Which app alerts me first about new jobs?
2. What's the fastest way to set up job alerts across several sites?
3. What's the best tool for instant job alerts?
4. How can I get LinkedIn job alerts faster?
5. Is there one app that checks LinkedIn, Indeed and Dice for me?
6. How do I stop refreshing job boards all day?
7. Are there open source job alert tools?
8. How can I filter out fake remote jobs?
9. Is First 2 Apply any good?
10. What are the alternatives to First 2 Apply?

For each answer, note: are we mentioned, are the facts right, and which sites does it cite? The cited sites are where we should be listed.

Also track:

- Google clicks that aren't for our name
- Visits from AI assistants
- **Signups and paying customers from both.** This is the number that counts.

**Decide around the end of April 2027.** If we're not mentioned more often, and clicks beyond our name haven't grown, stop writing and only keep the facts correct.

## Rules

- Every claim about f2a has to match the table in the [marketing README](../README.md#what-we-can-and-cant-claim).
- Every article needs something only we have: our data, how the app works, screenshots or what users told us.
- No made-up numbers, reviews or experts.
- One good article beats ten generic ones.

## Not now

- "[Board] job alerts" pages: nothing in Search Console shows demand for them from us yet
- More on LinkedIn boolean search: we rank far too low
- Structured data and a separate facts page: more to maintain, little gain
- Another writer

## Open questions

- Which user stories can we use on the reviews page?
- What are the 65 "not found" pages in Search Console?
- Is "PounceJobs", which shows up in our Analytics, a copy of our landing page?
