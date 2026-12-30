# Problems people ask about on Reddit

Collected with Codex (GPT-6.3-Astra) on 2026-12-30: 47 threads where someone asks for help, almost all from 2026. Codex says it opened every thread. We haven't checked them ourselves, so open a link before quoting it.

We chose the topics to search for, so the counts show what comes up, not how common a problem is.

## What we learned

1. **Hiring Cafe is the job search tool that comes up most,** in about 14 of the 47 threads. Most mentions are recommendations, some are complaints. f2a doesn't appear in Codex's results at all.
2. **People want fewer, better results,** not only more jobs. LinkedIn's search ignoring keywords and filters is a big complaint.
3. **Developers want to give fresh jobs to ChatGPT or Claude,** and struggle with old listings and unreliable scheduled runs.
4. **Checking often isn't everything.** Jobs can appear on a company's site before they reach the job boards.

## The five problems to go after

|     | Question to answer                                                                   | Threads                                                                                                                                                                                                                                             | Does f2a solve it?               |
| --- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| 1   | How do I get alerts from several job boards in one place?                            | [1](https://www.reddit.com/r/jobsearchhacks/comments/1t2qu5d/) [2](https://www.reddit.com/r/jobsearchhacks/comments/1yawdn4/) [3](https://www.reddit.com/r/jobhunting/comments/1rnulz7/) [4](https://www.reddit.com/r/jobhunting/comments/1uont03/) | Yes                              |
| 2   | How do I get fresh job listings into ChatGPT or Claude?                              | [1](https://www.reddit.com/r/ClaudeAI/comments/1yr06eg/) [2](https://www.reddit.com/r/ChatGPT/comments/1wodlum/) [3](https://www.reddit.com/r/ClaudeAI/comments/1vzhsy6/) [4](https://www.reddit.com/r/ClaudeAI/comments/1xaohgp/)                  | Only by CSV export today         |
| 3   | Why does LinkedIn show jobs that don't match my search, and how do I sort by newest? | [1](https://www.reddit.com/r/linkedin/comments/1vl2zo5/) [2](https://www.reddit.com/r/linkedin/comments/1t7g74b/) [3](https://www.reddit.com/r/linkedin/comments/1ww2rvf/) [4](https://www.reddit.com/r/linkedin/comments/1tmsvnh/)                 | Partly, Pro filter               |
| 4   | How do I hide a company or job aggregator on LinkedIn?                               | [1](https://www.reddit.com/r/linkedin/comments/1vqsuik/) [2](https://www.reddit.com/r/recruitinghell/comments/1wypduk/)                                                                                                                             | Yes with Pro, exact company name |
| 5   | How do I find remote jobs that aren't secretly hybrid?                               | [1](https://www.reddit.com/r/recruitinghell/comments/1xj4pcy/) [2](https://www.reddit.com/r/linkedin/comments/1yf367e/) [3](https://www.reddit.com/r/RemoteJobs/comments/1x2d1so/)                                                                  | Partly, Pro filter               |

## The best example so far

[Job search with AI help](https://www.reddit.com/r/jobsearch/comments/1yxgk74/job_search_with_ai_help/), r/jobsearch, 2026-12-30. This is problem 2 in one post.

The person set up ChatGPT to look for jobs automatically, and asks if Claude or Gemini would be better. Their problems:

- It sends jobs it already sent.
- They have to keep asking for new ones.
- It misses jobs, even when told to look beyond LinkedIn and Indeed.
- They can't tell if the automation is still running.

**Words people use:** "it already sent me this job", "nothing new to report", "it misses jobs", "beyond LinkedIn and Indeed", "hidden gems".

**Best advice in the replies:** keep a list of the jobs you've already seen and give it to the AI each time. Changing the AI probably won't stop the repeats. Two other commenters promoted their own tools.

**Our answer, posted in the thread:** there's no single place to search, some boards need a login, and scraping burns through the limits. Collect the jobs in one place first, then let the AI match them with the resume.

**Idea for f2a:** a "found since" filter in the MCP server, so the AI can ask only for jobs found since yesterday.

## What AI assistants answer today

Tested on 2026-12-30. Codex got each question twice and Claude once, each time in a fresh session with web search. One Codex run of question 4 failed, so there are 14 answers. This is close to the ChatGPT and Claude apps, but not the same. Gemini and Perplexity aren't tested yet.

**f2a is in none of the 14 answers. Neither is Hiring Cafe,** even though Reddit recommends it a lot.

|     | What they recommend                                                             | Decision                    |
| --- | ------------------------------------------------------------------------------- | --------------------------- |
| 1   | Email alerts from each board, collected with a Gmail filter, or a Zapier digest | **Write first**             |
| 2   | Alert emails in Gmail plus a daily scheduled task, or Indeed's own connector    | Wait for the f2a MCP server |
| 3   | The "Most recent" sort, the past 24 hours filter, exact phrases                 | **Write second**            |
| 4   | Free browser extensions such as Hide n' Seek                                    | Skip                        |
| 5   | We Work Remotely, FlexJobs, Remote.co, Working Nomads                           | Skip                        |

Small companies do get cited: TheirStack, LoopCV and Careerflow for question 1, HideJobs and JobLens for question 3.

## Waiting for a product change

- **Reposted jobs:** asked on Reddit and in our own feedback, but f2a doesn't detect them yet.
- **Watching company career pages:** often asked. f2a does it on Pro, in beta, for 10 pages, once a day.

## Leave alone

- Tracking applications: spreadsheets win, and people are happy with them
- Scams, ghost jobs, working abroad and getting no replies: f2a can't solve these

## Rules for each page

- Answer the question in the first two sentences, for free, without f2a.
- Test every step ourselves and add the date and screenshots.
- Say what f2a does about it, and what it doesn't.
- Ask ChatGPT, Gemini, Perplexity and Claude the question before publishing and a month later. Note which sites they cite.
