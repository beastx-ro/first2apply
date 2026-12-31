# Reddit research

What job seekers say in their own words, collected with Codex on 2026-12-29 from about 40 threads. Quotes marked ✓ were confirmed by a second, separate check. Votes come from search results and weren't checked.

Use the quotes for inspiration and wording. Don't show someone's post in a video or copy their joke.

## What we learned

1. **People don't refresh only to find jobs. They do it because they feel guilty when they stop.** So the message "you're allowed to stop" is stronger than "find jobs faster".
2. **Job boards have become a social feed.** People scroll them on the couch, in bed and between other apps.
3. **Alerts have two problems: late and irrelevant.** Being fast is only half of it.
4. **Applying early helps sometimes.** It does when the company reviews applications as they come in and stops once it has enough people. It doesn't when they wait for the deadline.
5. **"Remote", "new" and "entry level" are the words people trust least.** The funniest examples are listings that contradict themselves.
6. **The most popular jokes show a contradiction with a straight face.** Same action with opposite results, demands that keep growing, or a tiny reward after a huge effort.

## Quotes

### Stop refreshing

- ✓ "Every 10 minutes I find myself opening LinkedIn or indeed or whatever job board, just to refresh and hope SOMETHING good has finally appeared." ([r/recruitinghell](https://www.reddit.com/r/recruitinghell/comments/1trp25m/))
- ✓ "I keep refreshing the job boards every 30 mins to see if new ones have been posted" ([r/recruitinghell](https://www.reddit.com/r/recruitinghell/comments/1u9786o/))
- ✓ "I think I check LinkedIns job section more than instagram or TikTok." ([r/UKJobs](https://www.reddit.com/r/UKJobs/comments/1qeqjig/))
- ✓ "I do constantly check through out the day because I feel I'm not trying hard enough" ([r/AskUK](https://www.reddit.com/r/AskUK/comments/1s7legh/))
- ✓ "Recently I decided I can take one day off a week (usually Sunday) where I do not have to look." ([r/jobhunting](https://www.reddit.com/r/jobhunting/comments/1smbbq4/))

### Late or useless alerts

- ✓ "whenever I click through the email to the job posting it is already at least a day old." ([r/linkedin](https://www.reddit.com/r/linkedin/comments/1c1uj9g/), 2024)
- ✓ "Linkedin sends daily emails for new job postings, but by the time I check, hundreds of people have already applied." ([r/jobsearchhacks](https://www.reddit.com/r/jobsearchhacks/comments/1t2qu5d/))
- ✓ "Where did my old job alerts pulling the actual key words I asked for go?!" ([r/austinjobs](https://www.reddit.com/r/austinjobs/comments/1x0s7cx/))

Does applying early matter?

- **Yes:** ✓ "We just review resumes and screen candidates until we have enough in the pipeline to fill the role." ([r/askrecruiters](https://www.reddit.com/r/askrecruiters/comments/1v29f8s/))
- **No:** ✓ "I put zero weight on when an application is submitted, so for me it makes no difference." ([r/auscorp](https://www.reddit.com/r/auscorp/comments/1jc78vx/))

### Filters that don't filter

- ✓ "Location: Remote. Location Type: Hybrid." ([r/recruitinghell](https://www.reddit.com/r/recruitinghell/comments/1v0hj04/))
- ✓ "No matter what I search, it’s the same 8172627281 jobs at the top because they’re promoted, even if I sort by “most recent”." ([r/recruitinghell](https://www.reddit.com/r/recruitinghell/comments/1sz2pz0/))
- "Is anyone noticing the same jobs and same companies listing and relisting the same jobs over and over" ([r/recruitinghell](https://www.reddit.com/r/recruitinghell/comments/1ugpk25/))

## Popular jokes

- [A "now hiring" sign at a place that isn't hiring](https://www.reddit.com/r/recruitinghell/comments/1ueqb6j/): the contradiction is on screen, and nobody explains it.
- [Entry level pay for an expert](https://www.reddit.com/r/memes/comments/1v907uu/): demands grow, the reward doesn't.
- [Hanging up on a late recruiter](https://www.reddit.com/r/recruitinghell/comments/1rmq7n1/): the applicant gets to say no for once.

Happy posts about finally getting a job do very well too, so not everything has to be bitter.

## Saved threads

- 2026-12-30: ["What are the best auto apply tools to use in 2027"](https://www.reddit.com/r/jobsearchhell/comments/1yx8hsa/what_are_the_best_auto_apply_tools_to_use_in_2027/) (r/jobsearchhell). Someone asks for real experience with JobCopilot, AIApply, LoopCV and Tsenta, and nobody shares any results. Comments worry about applying to jobs you don't qualify for, applications sent with "missing information", and whether these tools lead to interviews. One developer promotes their own tool, and a vague comment recommends Tsenta. Reviews of these four tools are in [auto-apply-reviews.md](auto-apply-reviews.md).
- 2026-12-29: ["Is there actually a tool that can find jobs across the entire internet and automatically apply to them?"](https://www.reddit.com/r/jobsearch/comments/1ywi87f/is_there_actually_a_tool_that_can_find_jobs/) (r/jobsearch). A developer asks why nobody has built it, and is thinking about building an open source one. Several comments prefer targeted applications that a person approves, and others promote their own tools.
- 2026-12-28: ["Looking for AI prompts to hunt for job offers and tailor my resume for ATS"](https://www.reddit.com/r/jobsearchhacks/comments/1yvvxpn/looking_for_ai_prompts_to_hunt_for_job_offers_and/) (r/jobsearchhacks). Someone wants prompts to find jobs that match their resume, then tailor the resume to each one. One comment warns that jobs found by AI can be "either expired or impressively imaginary", and another says to rewrite existing bullets "without inventing new metrics or skills". Others recommend HiringCafe, Backchanneljobs, Octopus Agent (by its developer) and a Talvio plugin for ChatGPT. Only 5 of the 13 comments were visible. Idea: a guide with prompts for finding jobs and tailoring a resume with Claude or ChatGPT.

## Keep in mind

- People complain on Reddit, so this shows what annoys them, not how common it is.
- Reddit votes don't predict video views.
- Some people check job boards all day because it works, for example for shifts that are gone in minutes. An hourly scan doesn't help them.

## How to repeat it

Reddit works through Codex's web search. Run it from an empty folder, and keep the product and personal details out of the prompt:

```bash
codex exec --web-search live -s read-only --skip-git-repo-check --ephemeral -o result.md "<question>" < /dev/null
```

Ask for exact quotes with links, then check the ones you want to use in a new run. Mix in a fake quote to see if the check catches it.
