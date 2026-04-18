# Rank - Up

Rank - Up is a gamified placement-preparation web app. It has login, dashboard, daily challenges, subject progress, game hub, doubts platform, leaderboard, and profile sections.

The current project is written in plain HTML, CSS, and JavaScript modules. It does not need React, Vite, or npm to run.

## How To Run

Because the JavaScript uses `type="module"`, do not open `index.html` directly with double-click if your browser blocks module imports.

Recommended option with VS Code:

1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Click **Open with Live Server**.

Alternative option with Python:

```powershell
cd "d:\Projects\Quntaum Hackthon"
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## Project Structure

```text
Quntaum Hackthon/
  index.html
  styles.css
  constants.js
  README.md
  anti/
    main.js
    state.js
    auth.js
    dashboard.js
    games.js
    doubts.js
    friends.js
    leaderboard.js
    profile.js
    style.css
```

## File Details

### `index.html`

This is the main entry file for the website.

It does these things:

- Sets the page title to `Rank - Up`.
- Loads the main CSS file: `styles.css`.
- Loads the extra feature CSS file: `anti/style.css`.
- Creates the root app container: `<div id="app"></div>`.
- Starts the JavaScript app by loading `anti/main.js` as a module.

Important line:

```html
<script type="module" src="./anti/main.js" defer></script>
```

If the website is not loading, first check this file and make sure the path to `anti/main.js` is correct.

### `styles.css`

This is the main design file.

It contains the base visual system for the app:

- Dark futuristic background
- Header
- Logo styling
- Navigation buttons
- Cards
- Dashboard grid
- Level progress bar
- Daily challenge cards
- Subject progress cards
- Quiz/game UI styles
- Leaderboard rows
- Badge grid
- Buttons
- Responsive layout

Edit this file when changing the main look and feel of the app.

Examples of things to edit here:

- App colors
- Font sizes
- Card spacing
- Header design
- Mobile responsiveness
- Button styles

### `constants.js`

This file stores shared static data used across the app.

It exports:

- `SUBJECTS`
- `BADGES`
- `LEADERBOARD`
- `DAILY_CHALLENGES`

Use this file when changing common data.

Examples:

- Add a new subject.
- Change subject progress.
- Add a new badge.
- Change leaderboard users.
- Add or edit daily challenges.

Main exports:

```js
export const SUBJECTS = [...]
export const BADGES = [...]
export const LEADERBOARD = [...]
export const DAILY_CHALLENGES = [...]
```

### `anti/main.js`

This is the main controller of the app.

It does these things:

- Imports all page/component render functions.
- Finds the root app container using `document.querySelector("#app")`.
- Checks if the user is logged in.
- Shows the login screen when there is no user.
- Renders the app shell after login.
- Builds the header.
- Builds the navigation bar.
- Switches between pages/tabs.
- Handles global click events.
- Starts the app by calling `render()`.

This file connects everything together.

Main tabs handled here:

- `dashboard`
- `games`
- `doubts`
- `friends`
- `leaderboard`
- `profile`

Avoid editing this file unless you are:

- Adding a new page/tab.
- Changing navigation.
- Changing global click behavior.
- Changing how the app starts.

### `anti/state.js`

This file stores the app's shared state.

It exports:

- `state`
- `getLevelInfo(xp)`
- `saveDatabase()`

The `state` object contains:

- Current tab
- Logged-in user
- XP popup state
- Quiz/game state
- Mock users
- Friends list
- Friend chat messages
- Doubts feed

Important state fields:

```js
state.tab
state.user
state.xpPopup
state.quiz
state.users
state.friendUsernames
state.activeFriend
state.friendChats
state.doubts
```

The helper function `getLevelInfo(xp)` calculates:

- Current level
- XP inside current level
- XP needed for next level
- Progress bar percentage

The helper function `saveDatabase()` stores the current state in browser `localStorage` using the key `rankup_db`.

Use this file when changing global app data or mock database values.

### `anti/auth.js`

This file handles login/auth UI.

It exports:

- `renderAuth()`
- `handleAuthAction(event, render)`

`renderAuth()` displays:

- Login card
- Username input
- Password input
- Login button

`handleAuthAction()` does this:

- Reads the username input.
- Searches for a matching user in `state.users`.
- Creates a new user if the username is not found.
- Sets `state.user`.
- Changes the tab to `dashboard`.
- Re-renders the app.

Use this file when changing:

- Login page design
- Login form fields
- New user creation logic
- Authentication behavior

### `anti/dashboard.js`

This file renders the dashboard page.

It exports:

- `renderDashboard(render)`

The dashboard shows:

- User level
- XP progress bar
- Today's challenge score
- Global rank card
- Daily challenge list
- Subject progress cards

It imports:

```js
import { state, getLevelInfo } from './state.js';
import { DAILY_CHALLENGES, SUBJECTS } from '../constants.js';
```

Use this file when changing:

- Dashboard layout
- Level card
- Daily challenges display
- Subject progress section
- Dashboard stats

### `anti/games.js`

This file renders the Games Hub.

It exports:

- `renderGames(render)`
- `handleGamesAction(event, render)`

The Games Hub currently has three modules:

- Rapid Fire Battle
- Logic Flow Puzzle
- Memory Matrix

Important state field:

```js
state.activeGame
```

When a game card is clicked, `state.activeGame` changes and the selected game screen is shown.

Current game screens are placeholders. This is the best file for a teammate who wants to build game features.

Use this file when changing:

- Game hub cards
- Game selection behavior
- Battle game implementation
- Logic puzzle implementation
- Memory game implementation

### `anti/friends.js`

This file renders the Friends page and chat UI.

It exports:

- `renderFriends()`
- `handleFriendsAction(event, render)`

The Friends page shows:

- Friend list
- Online status indicator
- Selected friend chat panel
- Existing mock chat messages
- Message input
- Send button
- View Profile button for the selected friend

It uses these state fields from `anti/state.js`:

```js
state.friendUsernames
state.activeFriend
state.friendChats
```

Current behavior:

- Clicking a friend opens their chat.
- Sending a message adds it to that friend's chat.
- Messages are stored in app state and saved to localStorage through `saveDatabase()`.
- View Profile opens that friend's profile.

Use this file when changing:

- Friends page layout
- Chat UI
- Message sending logic
- Friend selection
- Future real-time chat integration

### `anti/doubts.js`

This file renders the peer-to-peer doubts platform.

It exports:

- `renderDoubts(render)`
- `handleDoubtsAction(event, render)`

The doubts page shows:

- Ask Question button
- Reward system card
- Doubt cards
- Upvote button
- Downvote button
- Subject tag
- Author username
- Answer count

Current behavior:

- Upvote works.
- Upvote gives the current user `+5 XP`.
- Downvote button is visible but not fully implemented yet.
- Ask Question button is visible but not fully implemented yet.

Use this file when changing:

- Doubts feed UI
- Asking questions
- Voting behavior
- Answer system
- XP rewards for helping

### `anti/leaderboard.js`

This file renders the leaderboard page.

It exports:

- `renderLeaderboard()`

It imports:

```js
import { state } from './state.js';
import { LEADERBOARD } from '../constants.js';
```

The leaderboard does this:

- Reads mock leaderboard data from `constants.js`.
- Adds the current logged-in user if needed.
- Sorts users by XP.
- Recalculates ranks.
- Displays rank, avatar, name, level, XP, and streak.

Use this file when changing:

- Leaderboard layout
- Ranking rules
- User highlighting
- Leaderboard filters
- College/friends/global tabs

### `anti/profile.js`

This file renders the profile page.

It exports:

- `renderProfile(usernameToView)`

The profile page shows:

- Avatar
- Name
- Username
- Level
- Total XP
- Streak
- Achievement badges

It imports badge data from `constants.js`.

Use this file when changing:

- Profile design
- Profile stats
- Badge display
- Public profile viewing

### `anti/style.css`

This is extra CSS for newer app sections.

It styles:

- Login page
- Login card
- Glass input fields
- Doubts grid
- Doubt cards
- Vote buttons
- Game hub grid
- Game cards
- Friends list
- Chat panel
- Chat bubbles
- Chat input

Use this file when changing styles that are specific to:

- Login
- Doubts
- Games

Main shared styling should stay in `styles.css`.

## Team Work Suggestions

Recommended team split:

1. Login member: `anti/auth.js`
2. Dashboard member: `anti/dashboard.js`
3. Games member: `anti/games.js`
4. Doubts member: `anti/doubts.js`
5. Friends/chat member: `anti/friends.js`
6. Leaderboard member: `anti/leaderboard.js`
7. Profile member: `anti/profile.js`
8. Styling member: `styles.css` and `anti/style.css`
9. Data member: `constants.js` and `anti/state.js`

Try to let each person work mostly in their assigned file. This avoids merge conflicts.

## How The App Flow Works

1. Browser opens `index.html`.
2. `index.html` loads CSS files.
3. `index.html` loads `anti/main.js`.
4. `anti/main.js` imports all other modules.
5. App checks `state.user`.
6. If there is no user, login page is shown.
7. After login, `state.user` is set.
8. App switches to `dashboard`.
9. Navigation buttons update `state.tab`.
10. `renderMainContent()` chooses which page to display.
11. `saveDatabase()` stores state updates in browser localStorage.

## Adding A New Page

To add a new page:

1. Create a new file inside `anti/`, for example:

```text
anti/settings.js
```

2. Export a render function:

```js
export function renderSettings() {
  return `<div class="card">Settings</div>`;
}
```

3. Import it in `anti/main.js`:

```js
import { renderSettings } from './settings.js';
```

4. Add it to the nav array in `anti/main.js`:

```js
{ id: "settings", label: "Settings" }
```

5. Add it inside `renderMainContent()`:

```js
if (state.tab === "settings") return renderSettings();
```

## Known TODOs

These parts are currently incomplete or placeholder:

- `anti/games.js`: real games are not fully implemented yet.
- `anti/doubts.js`: Ask Question button needs functionality.
- `anti/doubts.js`: Downvote button needs functionality.
- `anti/leaderboard.js`: current user highlighting can be improved.
- `anti/friends.js`: chat is local demo state, not real-time database chat yet.

## Quick Verification

To check JavaScript syntax:

```powershell
node --check .\constants.js
node --check .\anti\main.js
node --check .\anti\state.js
node --check .\anti\auth.js
node --check .\anti\dashboard.js
node --check .\anti\games.js
node --check .\anti\doubts.js
node --check .\anti\friends.js
node --check .\anti\leaderboard.js
node --check .\anti\profile.js
```

All JavaScript files should pass before sharing the project with teammates.
