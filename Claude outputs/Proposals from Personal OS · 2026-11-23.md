# Proposals from Jared's Personal OS · Nov 23, 2026

Features proven in Jared's personal operating system (his own app, used daily) that could fill gaps in Neuma V3. Each one is a proposal, not a decision. The decision log is retired (README, Nov 18), so nothing here is logged. Jared picks, then the screens follow.

Written against the V3 mockups as of Nov 20: the left nav is Feed, Contexts, Agents, Automations, Sources, Settings. Agents, Automations and Sources are still blank.

## Summary

| # | Proposal | Fills | Importance | Effort |
|---|---|---|---|---|
| 1 | Agents propose, people approve, and agents earn autonomy on a trust ladder | Agents page (blank) | Critical | Medium |
| 2 | Meeting follow-up agent: actions, filing, recap draft | Open question: "What does the Follow-up agent on a meeting do?" | Important | Small |
| 3 | Operating review: a board of advisors for the CEO | Agents page, Feed | Important | Medium |
| 4 | Briefs the night before every meeting | Meeting brief (Screen 5) delivery | Important | Small |
| 5 | How we operate: company rules every agent reads | Settings Access tab (not drawn) | Critical | Small |
| 6 | Ask and act from Slack | Slack (Screen 6) | Medium | Medium |
| 7 | Dismiss reasons become standing guidance | Dismiss menus (Screen 3, 13) | Medium | Small |
| 8 | Data health: say when Neuma's record has gaps | Integrations "Needs attention" | Medium | Small |

Pick first: 1 and 2. They give the Agents page its job and close an open question.

---

## 1. Agents propose, people approve, and agents earn autonomy

**What.** Every agent's output is a proposal: a new action, a due-date move, a filing into a Context, a drafted email or message. Nothing joins the record or leaves Neuma until a person approves it. Each kind of proposal is a lane, for example "recap emails to meeting attendees", "actions from 1:1s" or "Slack replies to scheduling questions". A lane keeps a track record of how people handled its proposals: approved as written, edited first, dismissed. Once it has earned it (in the personal app: 10 approved, at most 1 in 10 edited, none of the last 10 dismissed), Neuma suggests granting it. A person with the right role can then grant "sends by itself after a stop window" (15 min, 1 hour or 4 hours). The proposal shows a countdown and Stop. Daily limits apply. A proposal never auto-sends with a missing recipient or an error, and a grant only covers proposals made after it.

**The inbox.** One place for everything waiting on you, grouped by what you have to do, not by which agent made it: Decisions, New actions, Due-date moves, Emails and links. Rows are one line (the label, then where it came from) with Approve and ✕. Click a row to see why. Items older than 3 days fold away under "Older, probably out of date" with Dismiss all.

**Why.** Who can reach data and what Neuma does on someone's behalf is Critical in this product. Buyers will ask "what can it do without me?" The ladder gives a clear, gradual answer, and the track record shows why a lane is trusted. It matches V3's existing rule that Neuma suggests and a person adds (Suggested card, Nov 18).

**Where.** Agents page: the Inbox tab first, then Agents (each with its trigger and on/off switch) and History. Grants live in Settings, Access.

**Open.**
- Who may grant a lane: the person only, team leads, or Super admin?
- Is a grant per person or workspace-wide?
- Should some lanes never be grantable (anything to an external domain, anything with money)?

## 2. Meeting follow-up agent

**What.** After each meeting, the agent proposes three things, all in the inbox:
1. The actions each person committed to, with duplicates of open actions removed, linked to the people involved and quoting the line where they said it.
2. Which Context(s) the meeting belongs in.
3. A recap email to attendees (thanks, decisions, who does what by when), for review before sending.

It reads past proposals so it never proposes the same thing twice, including ones that were dismissed.

**Why.** It answers the open question in the V3 log ("What does the Follow-up agent on a meeting do?") and confirms the unreviewed assumption ("Draft follow-up"). Running on Jared's own meetings, it removes most post-meeting admin.

**Where.** The Follow-up agent button on the Meetings tab detail (People Context and other Contexts), and automatically after each meeting when switched on.

**Open.** Does the recap go to everyone in the room or only internal attendees by default? Does "who does what" include other people's actions, or only the sender's?

## 3. Operating review: a board of advisors for the CEO

**What.** Once a month (first Saturday, or weekly if chosen), five advisors each review their part of the company from the Contexts the CEO can open: Finance, Sales, Customer Success, People and Strategy. They work in parallel. A chair then runs the meeting:
- **Summary:** three sentences on the state of the company.
- **Debate:** where advisors disagree (Sales wants the discount, Finance says margin can't take it) and the board's view.
- **Decisions:** exactly three, each with 2–3 options and the board's pick marked. The CEO chooses one or writes their own.
- **Actions:** to approve.
- **Watch list:** things to check next time.

The next review opens with what was chosen last time and whether it happened.

**Why.** "Sold to CEOs" needs something only the CEO gets and can't get elsewhere. It uses the record Neuma already keeps, turns Patterns into decisions, and creates a monthly habit. In the personal app, the first meeting's three decisions were things that weren't on any list.

**Where.** Agents (as an agent) and Feed (the decisions card). The full minutes go in History.

**Watch.** It must run per person, over only the Contexts that person can open. People Contexts stay with their two people (Super admin can't open them), so the board never reads them for anyone else.

**Open.** Are the five functions fixed or set per company? Can a CEO share the minutes with their leadership team, and if so is it Roll up-style sharing?

## 4. Briefs the night before

**What.** At 6pm, Neuma prepares a one-page brief for each of tomorrow's meetings with people. If that's missed, it catches up at 6am. Sections:
- **Goal:** the one thing to get out of it.
- **Background:** with dates.
- **Open between you:** who owes what.
- **Talk about:** or questions to ask.
- **Bring or do before.**
- **Watch out:** sensitivities and timing.

The kind of meeting changes the brief: an external customer, a 1:1, a team sync. It skips solo blocks and holds.

**Why.** Screen 5 already has the brief inside Zoom. This adds when it arrives (before the day, not at join time) and a fixed shape that's quick to scan. In the personal app, "Open between you" and "Watch out" are the sections people actually use.

**Where.** Meeting brief (Screen 5): add "Arrives the evening before" to how people get to the brief, plus a Feed card for today and tomorrow.

## 5. How we operate

**What.** One company page that every agent reads before it does anything:
- **Values and principles.**
- **How we like things done:** tone, sign-off, which address for what.
- **Never:** hard limits, for example "never email a customer about pricing", "never share pipeline numbers outside Sales".
- **Agents may do without asking:** the granted lanes from proposal 1, listed so agents know.

People can add their own preferences on top (Profile), within the company's limits.

**Why.** It's the governance page enterprise buyers look for, and it makes agents behave consistently. In the personal app, putting the person's own words at the top of every agent prompt was the single biggest quality change.

**Where.** Settings, Access tab. The tab isn't drawn yet, and the log already gives it Super admin, the Full sources default and the transcripts switch.

**Open.** Who edits it: Super admin only, or admins too? Do personal preferences ever override company ones? (Suggested: never for Never, yes for tone.)

## 6. Ask and act from Slack

**What.** DM Neuma in Slack the way you'd text an assistant. It answers with citations from Contexts you can open, and can act: "add an action to follow up with Sarah Friday", "draft a recap of today's sync". Actions go through proposal 1's approval and lanes. Neuma replies in the same thread and never posts to others without approval.

**Why.** Screen 6 has asking in a channel and in DMs. This adds doing, which is what made the personal version a daily habit.

**Where.** Slack (Screen 6.1 Direct message).

## 7. Dismiss reasons become standing guidance

**What.** When someone dismisses with a reason ("Not relevant", "Don't suggest items like this"), they can tick "Remember this". Remembered reasons are kept per person (and per Context type) and given to the agents every time they run. The person sees and edits the list in Settings, under "What Neuma has learnt from you".

**Why.** Screen 3 and 13 already collect dismiss reasons "to teach Neuma". This closes the loop visibly, so people can see the teaching worked and fix it when it's wrong.

## 8. Data health

**What.** Say plainly when the record has gaps, for example:
- "No transcript for 3 of this week's meetings"
- "Zoom disconnected since Tuesday"
- "Sarah's inbox isn't connected, so emails are missing from your People Context"

These show in Feed and on the affected Context, each with the fix.

**Why.** An AI summary of an incomplete record reads as complete. In the personal app, a quiet data error once inflated a headline total for days because the warning lived on a page nobody opened.

**Where.** Integrations "Needs attention", surfaced in Feed.

---

## Not proposed

Money, tax, health, life admin and birthdays from the personal app. They're personal, sensitive and outside Neuma's scope.
