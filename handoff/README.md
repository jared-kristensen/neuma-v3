# Neuma build handoff

Five screens, tagged for the build pipeline. Made on Dec 2, 2026 from the `neuma-v3` prototype. The prototype files are unchanged.

## Files

| File | Feature | Source in neuma-v3 | What to build |
|---|---|---|---|
| `people-directory.html` | People directory | people.html · Screen 16 | A real screen. Ship the markup. Rows open Ask My Avatar. |
| `ask-my-avatar.html` | Ask My Avatar | profile.html · Screens 15, 15.1 | A real screen. Ship the markup. |
| `zoom-companion.html` | Zoom In-App Companion | meeting-brief.html · Screens 5.2, 5.4 | A real screen. Ship the panel (`<aside data-feature>`), not the mock Zoom window. |
| `claude-desktop.html` | Claude Desktop | claude.html · Screens 10, 10.1, 10.2 | Claude draws the UI. Build the MCP server. The tags mark tool titles and JSON. |
| `slack.html` | Slack | slack.html · Screens 6, 6.1, 6.3 | Slack draws the UI. Build Block Kit messages. The tags map to payload fields. |
| `handoff.css` | Shared styles | Tailwind utilities compiled with `shared/tailwind-config.js`, then `shared/neuma.css` unchanged | |
| `zoom-companion.css` | Zoom panel styles | Copied unchanged from the Screen 5.2 panel | |
| `prototype-chrome.css`, `prototype-chrome.js` | State switcher | Prototype only. Never ship | |
| `screenshots/` | 33 PNGs | `<feature>__<state>__<viewport>.png` | |

Open any HTML file in a browser. Fonts load from Google Fonts. Everything else is local.
Add `?state=<key>` to open a state directly. Add `&chrome=0` to hide the switcher.

## The 5 conventions

1. **Prototype chrome.** `data-ignore-chrome="true"` marks everything that must not ship: the state switcher, its script, the mock Zoom window, and all Slack and Claude app chrome. The switcher sits outside the `data-feature` container in every file.
2. **Dynamic and static.** `data-dynamic="<field>"` marks backend data. `data-static="true"` marks fixed copy and buttons. A field ending in `[]` is a list container. Its first child is the item template.
3. **States.** `data-state="<keys>"` on a block means it shows only in those states. A block with no `data-state` shows in all of them. `<html data-current-state>` holds the current key.
4. **Interaction notes.** HTML comments that start with `INTERACTION:`, placed directly above the element. All of them are listed below.
5. **Source and screenshots.** Source is the five `.html` files. Screenshots are 1440x900 for all five, plus 400x800 for the Zoom sidebar.

Extra attributes: `data-feature` (the container to build), `data-screen`, `data-viewport`.

## States

"NEW" means it was not in the prototype. It was designed for this handoff and needs Jared's review before build.

### People directory

| State | What it shows | Status |
|---|---|---|
| `default` | All tab, most-interacted first | Existing (16) |
| `empty` | Search matches no one | Existing (16) |
| `loading` | Skeleton rows | NEW |
| `error` | List failed to load, Try again | NEW |
| `active-interaction` | Search in progress, row hovered with Ask pill | Existing (16) |
| `variant-past-employees` | Past employees tab | Existing (16) |

### Ask My Avatar

| State | What it shows | Status |
|---|---|---|
| `default` | Conversation with two answered questions | Existing (15.1) |
| `empty` | First visit, large centred profile | Existing (15) |
| `loading` | Answer streaming in | NEW |
| `error` | Answer request failed, Try again | NEW |
| `active-interaction` | Source chip open with the passage | NEW |

### Zoom In-App Companion

| State | What it shows | Status |
|---|---|---|
| `default` | Summary tab, populated | Existing (5.2) |
| `empty` | Meeting in no Context, suggestions | Existing for Meet and Teams (5.4 State A). Redrawn for Zoom |
| `loading` | Skeleton cards | NEW |
| `error` | Brief failed to load | NEW |
| `active-interaction` | Ask Neuma sheet, one answer with sources, one on its way | Existing (5.2 Live) |

### Claude Desktop

| State | What it shows | Status |
|---|---|---|
| `default` | Four tool calls, then the answer | Existing (10) |
| `empty` | No Context matches | NEW drawing of a rule in 10.2 |
| `loading` | Tool calls in progress | NEW |
| `error` | Full sources off | Existing (10.1) |
| `active-interaction` | A step open with request and response | Existing (10) |

### Slack

| State | What it shows | Status |
|---|---|---|
| `default` | Answer in a thread | Existing (6) |
| `empty` | Nothing in the Contexts | Existing (6.3) |
| `loading` | Placeholder reply | NEW |
| `error` | Could not reach Neuma, asker only | NEW |
| `active-interaction` | Unclear question, Use this buttons | Existing (6.3) |
| `variant-private-answer` | Channel cannot see the Context | Existing (6.3) |
| `variant-dm` | Direct message answer | Existing (6.1) |

## Field map

Field names are proposals. The repo has no API contract, so rename freely and keep the mapping. "Sample" is the placeholder text in the file.

### People directory

| Field | Sample |
|---|---|
| `viewer.initials` | JK |
| `viewer.displayName` | Jared K. |
| `viewer.workspaceDomain` | acmegtm.com |
| `people.counts.all` | 214 |
| `people.search.query` | (placeholder template) |
| `people.counts.pastEmployees` | 31 |
| `people.list[]` | (list) |
| `people.list[].avatar` | SM |
| `people.list[].ai.enabled` | (flag or indicator) |
| `people.list[].displayName` | Sarah M. |
| `people.list[].title` | Customer Success Manager |
| `people.list[].isPastEmployee` | Past employee |
| `people.page.range` | 1–12 |
| `people.page.total` | 214 |

### Ask My Avatar

| Field | Sample |
|---|---|
| `viewer.initials` | JK |
| `viewer.displayName` | Jared K. |
| `viewer.workspaceDomain` | acmegtm.com |
| `person.avatar` | SM |
| `person.ai.enabled` | (flag or indicator) |
| `person.displayName` | Sarah M. |
| `person.title` | Customer Success Manager |
| `avatar.thread.messages[]` | (list) |
| `avatar.thread.messages[].text` | Would you take the Initech lead? |
| `person.firstName` | Sarah |
| `avatar.answer.confidence` | Likely |
| `avatar.answer.text` | Yes. I’ve worked with their team since onboarding and I want… |
| `avatar.answer.citations[]` | (list) |
| `avatar.answer.citations[].label` | 1:1 · Nov 5 |
| `avatar.answer.citations[].sourceType` | Meeting |
| `avatar.answer.citations[].date` | Nov 10 |
| `avatar.answer.citations[].title` | Sales standup |
| `avatar.answer.citations[].excerpt` | Initech asked for one point of contact through the handover.… |
| `avatar.answer.citations[].speaker` | Sarah M. |
| `avatar.answer.citations[].timestamp` | 12:40 |
| `avatar.answer.citations[].url` | Open in Neuma |
| `avatar.streamAnswer` | A decision on the Initech lead first. Then 3 more |

### Zoom In-App Companion

| Field | Sample |
|---|---|
| `meeting.context.emoji` | 🧭 |
| `meeting.context.name` | Founder conversations |
| `meeting.host.hasNew` | (flag or indicator) |
| `meeting.issues.hasNew` | (flag or indicator) |
| `meeting.actions.hasNew` | (flag or indicator) |
| `meeting.decisions.hasNew` | (flag or indicator) |
| `zoom.liveCapture.active` | From this call See what’s new |
| `zoom.liveCapture.summary` | See what’s new |
| `meeting.toDiscuss.visibleToAttendees` | Visible to all |
| `meeting.toDiscuss[]` | (list) |
| `meeting.toDiscuss[].rank` | 1 |
| `meeting.toDiscuss[].title` | Decide whether the Zoom app is free, and how that fits the “… |
| `meeting.toDiscuss[].why` | Why: Raised on Oct 28. It pulls against the Sep 23 agreement… |
| `meeting.toDiscuss.moreCount` | Show 2 more |
| `meeting.issues.total` | All 13 → |
| `meeting.topIssues[]` | (list) |
| `meeting.topIssues[].rank` | 1 |
| `meeting.topIssues[].title` | Some atoms are only true for the call they came from |
| `meeting.topIssues[].detail` | Examples from the Sales Objection Handling output: “we integ… |
| `meeting.topIssues[].priority` | Critical |
| `meeting.actions.total` | All 19 → |
| `meeting.topActions[]` | (list) |
| `meeting.topActions[].rank` | 1 |
| `meeting.topActions[].title` | Sign up design partners who have call recordings ready |
| `meeting.topActions[].detail` | Go back to everyone Jared has spoken to and shortlist those … |
| `meeting.topActions[].whyItMatters` | This is the test we agreed on Sep 23 before spending more. A… |
| `meeting.topActions[].doneWhen` | A company has agreed to start, with recordings ready to uplo… |
| `meeting.topActions[].priority` | Critical |
| `meeting.decisions.total` | All 34 → |
| `meeting.latestDecisions[]` | (list) |
| `meeting.latestDecisions[].date` | Oct 28 |
| `meeting.latestDecisions[].title` | Neuma shows up inside Zoom, Slack and Gong, not as another a… |
| `meeting.latestDecisions[].detail` | People get Neuma in the tools they already use, rather than … |
| `zoom.meeting.elapsed` | 00:01:40 |
| `zoom.meeting.topic` | Head of Design · panel debrief |
| `meeting.contextSuggestions[]` | (list) |
| `meeting.contextSuggestions[].emoji` | 💼 |
| `meeting.contextSuggestions[].name` | Head of Design · open role |
| `meeting.contextSuggestions[].reason` | 2 of 3 attendees · title contains “Head of Design” |
| `meeting.gaps.count` | 3 |
| `companion.ask.messages[]` | (list) |
| `companion.ask.messages[].text` | What did we decide about pricing? |
| `viewer.initials` | JK |
| `companion.ask.messages[].answerHtml` | On Sep 23 you agreed every customer pays something, even a s… |
| `meeting.citations[]` | (list) |
| `meeting.citations[].label` | Neuma weekly · Sep 23 |
| `meeting.citations.count` | 3 |
| `companion.streamAnswer` | (flag or indicator) |

### Claude Desktop

| Field | Sample |
|---|---|
| `mcp.list_contexts.request` | (JSON) |
| `mcp.list_contexts.response` | (JSON) |
| `mcp.get_context.request` | (JSON) |
| `mcp.get_context.response` | (JSON) |
| `mcp.search_sources.request` | (JSON) |
| `mcp.search_sources.response` | (JSON) |
| `mcp.get_source.request` | (JSON) |
| `mcp.get_source.response` | (JSON) |
| `mcp.search_sources.error` | (JSON) |

### Slack

| Field | Sample |
|---|---|
| `slack.message.ts` | 4:43 PM |
| `slack.answer.headline` | Not decided yet. |
| `slack.answer.summary` | It’s open in Founder conversations and ranked first in Needs… |
| `slack.answer.facts[]` | (list) |
| `slack.answer.facts[].date` | Sep 23. |
| `slack.answer.facts[].text` | You agreed the test before spending more: a design partner w… |
| `slack.answer.openUrl` | Open in Neuma |
| `slack.answer.contexts[].name` | 🧭 Founder conversations |
| `slack.answer.notFound` | I can’t find an SLA agreed with Acme. |
| `slack.answer.closest` | The closest is a support question from the Oct 12 onboarding… |
| `slack.clarify.prompt` | There were 2 check-ins yesterday. Which one? |
| `slack.clarify.options[]` | (list) |
| `slack.clarify.options[].emoji` | 🎭 |
| `slack.clarify.options[].name` | Adelaide Festival Centre |
| `slack.clarify.options[].detail` | Check-in · 10:00am · 45 min |
| `slack.private.contextName` | Founder conversations |
| `slack.private.hiddenFromCount` | 6 |
| `slack.channel.name` | #general |
| `slack.private.dmUrl` | Open DM |
| `slack.answer.actions.openCount` | 2 |
| `slack.answer.actions[]` | (list) |
| `slack.answer.actions[].title` | Sign up design partners who have call recordings ready |
| `slack.answer.actions[].owner` | Jared K. |
| `slack.answer.actions[].priority` | Critical |

Notes on the map:

- `avatar.streamAnswer` and `companion.streamAnswer` are streams. Text arrives in chunks. Confidence and sources arrive when the stream ends.
- `avatar.answer.confidence` is an enum: `high` shows "Likely", `medium` shows "Fairly likely", `low` shows "Not enough to go on".
- `meeting.citations[]` has two kinds: a past source (grey chip) and a moment in the live call (green chip).
- `*.hasNew` and `zoom.liveCapture.active` are booleans that show or hide a dot or a row.
- Claude Desktop fields are the request and response of each MCP tool. The full contract is Screen 10.2 in `claude.html`.

## Interaction notes

### People directory

- Search filters by name as you type. It covers everyone, past employees included, whichever tab is open. While a search is active no tab is highlighted. Clearing it returns to the tab.
- Tabs switch the list between everyone current and people who have left. Switching a tab clears the search.
- Clicking anywhere on a row opens that person’s profile (Ask My Avatar).
- The Ask pill appears on row hover, only when the person has an AI. It opens the profile with the ask box focused. People without an AI show a chevron.
- Try again reloads the list (loading state).

### Ask My Avatar

- Back link returns to the People list.
- Sending the first question swaps this block for the compact profile row and the conversation.
- New chat clears the conversation and returns to the empty state.
- Clicking a source chip opens a small card with the passage behind it. See the active-interaction state.
- The card closes on outside click, on Escape, or when another chip opens. One card open at a time.
- Close button closes the card.
- Open in Neuma opens the source at that passage. The link only exists when the asker can open the source.
- Text streams in as it arrives. The confidence label and source chips appear when the stream ends.
- Try again resends the same question and moves to the loading state.
- Enter or the send button posts the question. The box clears and stays focused.
- While an answer is streaming, send is disabled.

### Zoom In-App Companion

- The wordmark opens the current Context in Neuma in the browser.
- The Context name opens a switcher that lists every Context this meeting matches, with search. The choice sticks for the meeting series.
- Close closes the Neuma app panel in Zoom.
- Attendees shows what everyone on the call can see. Host shows the host-only view (Patterns, Other meetings). Host appears only for the meeting host.
- Tabs swap the scroll area below. A blue dot means new items since the last meeting in this Context.
- "From this call" expands to the actions, decisions and issues Neuma has heard so far in this meeting. It shows only while the call is being captured.
- Host only. Toggles To discuss between "Visible to all" and hidden from attendees. Hidden shows the amber banner below.
- Hovering a row swaps the rank number for a tick. Ticking strikes the row through (Mark discussed).
- More expands the row in place to the full text. The label becomes Less.
- Why opens a popover that explains the ranking for this row.
- Thumbs up marks the row useful and trains the ranking.
- Dismiss asks for a reason, then collapses the row to "Dismissed · Undo".
- Show N more reveals the rest of the list in place.
- Opens the matching tab (Issues, Actions or Decisions) with the full list.
- Hovering a row swaps the rank number for a tick. Ticking strikes the row through (Mark resolved).
- Hovering a row swaps the rank number for a tick. Ticking strikes the row through (Mark complete).
- Cards fill in as each list arrives. Headers keep their place so the panel does not jump.
- Suggestions are a single-choice list. The first one is selected by default.
- New Context opens the Create Context form with this meeting already added as a source.
- Ticked by default. When ticked, later meetings in the same series join the chosen Context on their own.
- Adds the meeting to the selected Context, then loads its brief (loading state, then default).
- Try again reloads the brief (loading state).
- Opens Neuma in the browser.
- Opens the Ask sheet with the gaps Neuma found: things from the Context that have not come up in this call. The count updates during the call.
- Enter or send opens the Ask sheet and posts the question. Disabled while the brief is loading.
- The sheet slides up over the scroll body. The header and the ask bar stay in place.
- Close returns to the brief. The conversation is kept for the rest of the call.
- A grey source chip opens that meeting or email in Neuma at the passage. A green "Live" chip jumps to that timestamp in this call's "From this call" list.
- Thumbs up or down sends feedback on the answer and shows a short "Thanks for the feedback" toast. Copy copies the answer text.
- Dots show until the first text arrives. Then the answer streams into an answer row like the one above.

### Claude Desktop

- "Used Neuma" collapses and expands the list of steps. Claude draws this group. Neuma supplies the step titles and the JSON.
- Each step is collapsed by default. Clicking a step shows the request Claude sent and the response Neuma returned.

### Slack

- Each date is a link. It opens the meeting, email or file that fact came from, in Neuma. No quotes are posted in chat.
- Open in Neuma opens the Context the answer came from, in the browser. Slack is read only. Changes happen in Neuma.
- Thumbs up or down is single choice. Clicking the selected one clears it. Both train the ranking, the same as thumbs on the Context page.
- Neuma posts this reply straight away, then replaces it in place with the answer. Slack has no skeleton block, so this is plain text.
- Try again reruns the same question and replaces this message with the placeholder, then the answer.
- Use this answers the question for that Context. The message is replaced in place by the answer (default state).
- Open DM opens the direct message with Neuma, where the full answer is waiting.

## Not covered. Decide before build

- **Zoom: other tabs and views.** Only the Summary tab is tagged. Issues, Actions and Decisions tabs, the Host view (Patterns, Other meetings, settings), the expanded "From this call" list, the Why popover, the dismiss reasons and the Context switcher exist in Screen 5.2 and are not in this handoff.
- **Zoom: Screen 5.4 states B, C and D.** More than one Context matches, no calendar event, and external guests on the call. Drawn for Meet and Teams only.
- **Zoom: no live speaker element.** The prototype does not show who is speaking. Nothing is tagged `zoom.liveSpeakers`.
- **People directory: pagination.** The footer reads "Showing 1–12 of 214". The prototype has no next-page control or scroll loading.
- **Ask My Avatar: AI turned off.** The company can turn a person's AI off. That state is not drawn.
- **Ask My Avatar: past employees.** The profile of someone who has left (ring, no green dot) is not drawn.
- **Ask My Avatar: "for her".** The disclaimer hard-codes a pronoun. It needs wording that works for anyone.
- **Ask My Avatar: source card.** The prototype's source chips do nothing. The card in `active-interaction` is new. Its excerpt, speaker and timestamp are sample data.
- **Claude Desktop: `closest`.** The empty state returns near matches in a `closest` array. Screen 10.2 states the rule and does not define the field.
- **Claude Desktop: connector errors.** Sign-in expiry and connection failures are drawn by Claude, not Neuma. Not in this file.
- **Slack: loading and error copy.** Both messages are new. Slack cannot draw skeletons, so loading is one line of text that is replaced in place.
- **Slack: customer answer (Screen 6.2).** Same message shape as `default`. Not repeated.
- **ChatGPT skin.** `claude.html` has a ChatGPT toggle. Left out. The MCP server is the same.
