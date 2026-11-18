# Neuma V3 · Decisions

The only decision log for Neuma V3. Design, scope and strategy. One line each. Newest at the bottom of each section.

## How to use this file

- Add a line the moment Jared decides something: date, decision, why, status, importance.
- Write the why at the time. It is the part that gets lost.
- Status is one of: Decided, Later, Option, Open, Superseded.
- Importance is one of: Critical, Important, Medium, Low.
  - Critical: who can see or reach data, what Neuma takes in, keeps or deletes, legal exposure, or the scope of the product. Getting it wrong breaks trust or forces a rebuild.
  - Important: shapes how a core flow, the architecture or the cost works.
  - Medium: how one feature behaves.
  - Low: copy, layout and small UI detail.
- When a decision changes, add a new line and mark the old one Superseded. Do not delete it.
- US date format (Nov 3).
- Run `python3 tools/build_decisions.py` after each change.

## About this log

Started fresh on Nov 17, 2026, when Neuma V3 forked from the Contexts mockups. It holds only decisions made for V3.

- The V2 log (361 decisions) no longer binds V3. It is reference only. Find it in git history (commit `01a50ce`) and in the old Contexts folder on Google Drive.
- The screens were copied from V2 and still show V2 behaviour. Where a screen and this log disagree, this log wins.

## Scope

File: `README.md, index.html`

| First seen | Decision | Why | Status | Importance |
|---|---|---|---|---|
| Nov 17 | Neuma V3 is a fork of the Contexts mockups, kept as a git repo at `~/git/neuma-v3` with GitHub as the remote. Git replaces `archive/`, `versions/` and `snapshot.py`. | Numbered copies grew to over 400 MB. The repo sits outside Google Drive because Drive sync can corrupt a git repo. | Decided | Medium |
| Nov 17 | The V3 decision log starts fresh. V2 decisions are reference only. | Jared's call. | Decided | Critical |
| Nov 17 | The left nav is Feed, Contexts, Agents, Automations, Sources, Settings, in that order. | Not recorded | Decided | Critical |
| Nov 17 | Agents, Automations and Sources are new pages. They are blank for now. Sources is not Integrations renamed. | Not recorded | Decided | Critical |
| Nov 17 | Every Member sees all six left nav items. | Not recorded | Decided | Important |

## Contexts directory (Screen 2)

File: `contexts.html`

| First seen | Decision | Why | Status | Importance |
|---|---|---|---|---|
| Nov 17 | The Contexts sub nav is All, Yours, Shared with you, then People, Accounts, Meetings, Projects, Teams. Saved views and Suggested stay below. | The five replace the V2 sample views. | Decided | Important |
| Nov 17 | People, Accounts, Meetings, Projects and Teams are Context types. Each is also a saved view in the sub nav, filtered by type. | Not recorded | Decided | Critical |
| Nov 17 | Where do Roll ups sit among the five Context types? In the Screen 2 mockup they show under All, Yours and Shared with you only. | Not recorded | Superseded | Medium |
| Nov 17 | Roll ups stay in V3. They are not one of the five types. They show under All, Yours and Shared with you. | Jared's answer: Roll ups still exist. The placement is the current mockup. | Decided | Important |
| Nov 17 | What order do the five types take in the sub nav? Proposed: People, Teams, Accounts, Projects, Meetings. | Who first, then what, then Meetings as the catch-all. | Superseded | Low |
| Nov 17 | The type order stays People, Accounts, Meetings, Projects, Teams. | Jared's call, over the proposed reorder. | Decided | Low |

## People Contexts

File: `contexts.html`

| First seen | Decision | Why | Status | Importance |
|---|---|---|---|---|
| Nov 17 | A People Context is created automatically between two individuals. | Not recorded | Decided | Critical |
| Nov 17 | A People Context holds issues, actions, decisions and patterns, plus the meetings and emails between the two people. | Not recorded | Decided | Critical |
| Nov 17 | Every meeting both people joined counts towards their People Context, not only meetings with just the two of them. | Not recorded | Decided | Critical |
| Nov 17 | Only the two people can open their People Context. Super admin cannot. | Not recorded | Decided | Critical |
| Nov 17 | The second person in a People Context can be outside the company. | Not recorded | Decided | Critical |
| Nov 17 | Where do the emails in a People Context come from: connected inboxes, forwarding to the Context, or a live read through the person's AI tool? | V2 ruled out connecting inboxes. | Superseded | Critical |
| Nov 17 | Emails in a People Context come from connected inboxes. Neuma connects to email in V3. | Jared's answer. V2 had ruled inboxes out. | Decided | Critical |
| Nov 17 | When the second person is outside the company, can they open the People Context, or only the person on Neuma? | Not recorded | Superseded | Critical |
| Nov 17 | An outside second person cannot open the People Context yet. Only the person on Neuma opens it. | Jared's answer: not yet. | Later | Critical |
| Nov 17 | A shared team meeting feeds many People Contexts. Does an item from it show in every pair that was in the room, or only when it involves both people? | Not recorded | Superseded | Important |
| Nov 17 | An item from a shared meeting shows in a People Context only when it involves both people. | Otherwise every pair in the room gets the same team items. | Decided | Critical |
| Nov 17 | The People Context page leads with a two-way ledger on Summary: You owe them, They owe you, Open between you. The Issues, Actions and Decisions tabs stay as on other Contexts. | Jared picked layout A of three. A relationship has two directions, and one Actions list hides that. | Superseded | Important |
| Nov 17 | Meetings and emails on a People Context get their own display, not a plain Sources tab. | Jared's call. | Decided | Important |
| Nov 17 | How are meetings and emails displayed on a People Context? Sketched: by topic, as a mixed timeline, or by medium. | Not recorded | Superseded | Important |
| Nov 17 | A People Context has an Ask button. It asks an AI version of the other person, which answers from the context that person has. | Jared's call. | Decided | Critical |
| Nov 17 | What can the AI version of a person draw on: only this People Context, everything both people can open, or everything that person has? The third reaches Contexts the asker cannot open, including the person's other People Contexts. | That conflicts with "Only the two people can open their People Context". | Open | Critical |
| Nov 17 | Who sees patterns on a People Context: each person only their own, both the same, or nobody at first? | A pattern about one person would be shown to that person. | Superseded | Critical |
| Nov 17 | On a People Context, patterns show as Needs attention. Both people see the same list. It works like an agenda made ahead of time. | Jared's call. | Decided | Critical |
| Nov 17 | Each person has their own Might be useful list on a People Context. It draws on other Contexts that person can open, and only that person sees it. | Jared's call. Each side brings context the other may not have, without leaking it. | Decided | Critical |
| Nov 17 | Meetings have their own tab on a People Context: a list with a topic filter on the left, and the meeting on the right with Notes and actions, Transcript and a Follow-up agent button. | Jared's mockup. | Decided | Important |
| Nov 17 | The meeting transcript can be read inside Neuma on the Meetings tab. | It is in Jared's mockup. V2 had no transcript reader. | Decided | Critical |
| Nov 17 | Emails have their own tab, separate from Meetings: threads on the left with Waiting on you, Waiting on them or Done, and the thread on the right with what Neuma found above the emails. | Claude's design, at Jared's request. Not yet reviewed. | Superseded | Important |
| Nov 17 | What does the Follow-up agent on a meeting do? | Not recorded | Open | Medium |
| Nov 17 | People Context actions are one list, not two. Each row shows its owner with an initials avatar and name. Rows use the Screen 3 Actions row. | Jared's call. Replaces the You owe and They owe split. | Decided | Important |
| Nov 17 | People Context Summary shows each item once. Actions already in Needs attention are left out of the Actions card, which says how many. Open between you is removed; Issues covers it. | Three of nine Summary rows were repeats. | Decided | Important |
| Nov 17 | People Context Summary has a Recent decisions card: the last three, dated, with See all. | The record of what the two people agreed should not be a tab away. | Superseded | Medium |
| Nov 17 | Each Might be useful item opens its source Context and can be dismissed, with Undo. | It was a dead end. | Decided | Medium |
| Nov 18 | People Context Summary has no decisions card. Decisions live on the Decisions tab. | Jared's call. A pre-meeting page does not need the record. | Decided | Medium |
| Nov 18 | Needs attention on a People Context holds up to 5 items. 3 show, the rest behind Show 2 more. | Same as Screen 3. Five is what a 30-minute 1:1 can cover. | Decided | Medium |
| Nov 18 | A People Context has no Emails tab. Emails feed issues, actions and decisions, and show as their source. | Jared: the Emails tab is not useful. The Meetings tab is. | Decided | Important |
| Nov 18 | The Issues, Actions and Decisions tabs on a People Context use the Screen 3 cards and rows. Tabs show no counts. | Consistency with Screen 3. | Decided | Low |
| Nov 18 | What goes in the right column of the Issues, Actions and Decisions tabs on a People Context? On Screen 3 it holds Patterns, which here became Needs attention. It is empty for now. | Not recorded | Open | Low |
| Nov 18 | On a People Context, an action row's second line is the owner's initials, when it was raised, then its source as a link: the meeting title or the email subject. A meeting link opens that meeting on the Meetings tab. Action rows show no priority. | Jared's format. The source is what you need to recall the context. | Superseded | Medium |
| Nov 18 | On a People Context, an action row's source shows only the meeting series (Weekly 1:1, Sales standup) or Email. The full meeting title or email subject shows on hover. A meeting source still opens that meeting. | Full titles repeated across rows looked odd, and the action title already says what it is about. | Decided | Low |
| Nov 18 | Needs attention items on a People Context have no tick. Neuma clears an item when what is behind it changes: the decision is made, the action is done. | They are not tasks. A tick would hide an item for both people while nothing was resolved. | Decided | Important |
| Nov 18 | Dismiss on a Needs attention item hides it for that person only. The other person still sees it. Thumbs up and dismiss teach Neuma what a good agenda item is. | Both people share the list, so one person's dismiss must not remove it for the other. | Decided | Important |
| Nov 18 | Action rows on a People Context have Dismiss on hover, beside thumbs up, as on Screen 3. | Jared's call. | Superseded | Low |
| Nov 18 | The People Context header has a ⋯ menu beside Ask: Copy link, then Hide for me. Edit, Make private and Delete are left out. | Matches Screen 3. Nobody owns a People Context and it is made automatically, so there is nothing to edit, share or delete. Copy link is Claude's addition, not yet reviewed. | Decided | Low |
| Nov 18 | The Meetings tab topic filter uses the Screen 3 Sort dropdown: a "Topic: All" button that opens a radio list with counts. The meeting count sits on the right. | Consistency with Screen 3. Jared asked for both dropdowns to match. | Decided | Low |
| Nov 18 | Action rows on a People Context have no thumbs up. Dismiss stays on hover. | Jared's call. People said those actions, so there is nothing to rate. | Decided | Low |
| Nov 18 | Dismiss on a People Context opens Screen 3's "Why dismiss this?" menu. Actions: Completed, Not relevant, No longer relevant, Wrong. Needs attention: Not for this meeting, No longer true, Not important, Wrong, Don't suggest items like this. The dismissed row shows the reason with Undo. | Reflect Screen 3. The reason is what teaches Neuma. Needs attention reasons are Screen 3's pattern reasons, reworded for an agenda; Claude's wording, not yet reviewed. | Decided | Medium |
| Nov 18 | Needs attention on a People Context is labelled for the next 1:1: "for your 1:1 on Thu, Nov 19". | Ties the agenda to the meeting it is for. Claude's 10/10 pass, not yet reviewed. | Superseded | Low |
| Nov 18 | Action rows on a People Context show a due marker only when an action is due today (amber) or late (rose). | Seven rows of equal weight hid what was urgent. Claude's 10/10 pass. | Superseded | Medium |
| Nov 18 | Actions in the Meetings tab detail use the same action row, without the source link. | One action row everywhere. Claude's 10/10 pass. | Decided | Low |
| Nov 18 | Meeting list rows show the date, then action and decision counts only when above zero. No dot. | "0 decisions" and the dot were noise. Claude's 10/10 pass. | Superseded | Low |
| Nov 18 | The right column on Issues, Actions and Decisions holds a private Might be useful card with items for that tab, from other Contexts you can open. | Jared asked for Claude's pick among suggestions, patterns and a private broader-context box. A private Patterns card would conflict with patterns showing as shared Needs attention. | Option | Medium |
| Nov 18 | Assumed: Sarah's AI answers only from this People Context. | Jared did not answer. Safest choice, and it removes the conflict with "Only the two people can open their People Context". | Option | Critical |
| Nov 18 | Assumed: the meeting button is Draft follow-up. It drafts a recap email to Sarah with decisions and next actions, for review before sending. | Jared did not answer. | Option | Medium |
| Nov 18 | Needs attention keeps the "suggested by Neuma" label. | Jared's call. | Decided | Low |
| Nov 18 | An action has a due date only when someone said one in a meeting or email ("by the fifteenth"). Neuma never guesses one. Only those actions show Due today or late. | Jared asked how Neuma would know the date. Most actions have none. | Superseded | Important |
| Nov 18 | Meeting list rows show only the date, title and summary. Topic and counts show in the meeting detail. | Jared's call. Too much in the list. | Decided | Low |
| Nov 18 | Action rows on a People Context show no due dates. | Jared's call. | Decided | Medium |
| Nov 18 | "You and Sarah" on Needs attention has a padlock, like "Only you" on Might be useful. | Jared's call. | Decided | Low |
| Nov 18 | The meeting detail header is Zoom and the date. Under the title: the topic as a grey chip, then action and decision counts. | The single meta line did not look finished. | Decided | Low |
| Nov 18 | On a People Context, the Issues, Actions and Decisions tabs hold only what was said in a meeting or email. Items Neuma works out itself go to Needs attention, not the tabs. | The tabs are a record. Neuma items showed twice, and an inferred issue about one person reads as fact to both. | Superseded | Important |
| Nov 18 | On a People Context, Actions and Decisions hold only what was said in a meeting or email. Issues also hold issues Neuma observes, labelled Identified by Neuma. | Jared: issues are often never said out loud, and the observed ones are the most valuable. | Decided | Important |
| Nov 18 | Actions and Decisions have a Suggested card in the right column, above Might be useful. Each item has Add and Dismiss. Nothing joins the list until a person adds it, and it then shows as Added by that person. | Jared's call. Neuma can propose rows without writing to the record itself. | Decided | Important |
| Nov 18 | Assumed: only you see your Suggested items. Once added, both people see the row. | Jared did not answer. Keeps an inferred item about one person from reaching the other unless someone chose to add it. | Option | Critical |
| Nov 18 | Issue rows on a People Context drop "Said by". Only Neuma's observed issues carry a label. | Jared's call. | Decided | Low |
| Nov 18 | Needs attention has no "You and Sarah" label. | Jared's call. | Decided | Low |
| Nov 18 | On issue rows, "Identified by Neuma" comes after the time and priority. | With Said by gone, a label at the front of only one row looked off. | Decided | Low |
| Nov 18 | People Context list cards are titled Issues, Actions and Decisions, not "Detected". | Jared's call. "Detected" no longer fits: issues include observed ones and rows can be added. Screen 3 still says Detected. | Decided | Low |
| Nov 18 | People Context Summary shows the newest 5 actions not already in Needs attention. See all shows the full count. The footer says how many sit in Needs attention and how many more are under See all. | Review: 7 rows made Summary a task list, and See all opened the same rows. | Decided | Medium |
| Nov 18 | The Summary Actions header splits open actions by owner: yours and Sarah's, with initials. | Who owes whom is the main question in a two-person view. | Decided | Medium |
| Nov 18 | Actions on a People Context sort newest first. | The old order mixed 3 weeks ago between 5 and 6 days ago. | Decided | Low |
| Nov 18 | Summary's right column adds a Your 1:1s card under Might be useful: the next 1:1, with Needs attention as its agenda, and the last 1:1 with its outcomes. The last one opens on the Meetings tab. Needs attention says "Agenda for Thu's 1:1". | The page never used the next meeting, and nothing showed what happened last time. | Decided | Medium |
| Nov 18 | A Might be useful item on Summary names the item on the page it bears on. Clicking it scrolls to that row and highlights it. | Joining outside context to the work here is the point of Might be useful. | Decided | Medium |
| Nov 18 | Cards on the People Context have no gradient top border. The wash header stays. | Decoration with no meaning. | Decided | Low |
