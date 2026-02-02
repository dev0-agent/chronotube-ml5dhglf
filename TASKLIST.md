# Task List

This file shows the current progress of all tasks in this project.
It is automatically updated by dev0 as tasks are completed.

---

## Phase 1

- [ ] ⏳ **Initialize TanStack Start Project**
  Set up the repository with TanStack Start. Configure Tailwind CSS for styling. Set up Drizzle ORM with SQLite and create the initial database connection file. Ensure the dev server runs correctly.

- [ ] ⏳ **Define Database Schema**
  Create Drizzle schema definitions. We need a 'videos' table (id, youtubeId, title, thumbnail, duration) and a 'bookmarks' table (id, videoId, timestamp, note, createdAt). Run the initial migration to generate the SQLite file.

## Phase 2

- [ ] ⏳ **Server Function: Fetch Video Metadata**
  Create a TanStack Start server function (RPC) that takes a YouTube URL, extracts the ID, and fetches metadata (title, thumbnail) using the YouTube Data API (or oEmbed for a key-free alternative). Return a structured object ready for DB insertion.

- [ ] ⏳ **Library Dashboard UI**
  Create the main landing page. It should display a grid of saved videos. Include a simple input form at the top to paste a YouTube URL. Connect the form to the server function from the previous task to save new videos to the DB.

- [ ] ⏳ **YouTube Player Component**
  Build a React component wrapping `react-youtube` or the native IFrame API. It needs to expose methods to `seekTo` and `getCurrentTime`. It should accept a `videoId` prop.

- [ ] ⏳ **Video Detail Page Layout**
  Create a dynamic route `/video/$videoId`. Layout should have the Player Component on the left (or top) and a sidebar/list for bookmarks on the right (or bottom). Fetch video details from the DB based on the route param.

- [ ] ⏳ **Implement Bookmark Creation**
  Add a 'Capture Timestamp' button to the Video Detail page. When clicked, get the current time from the Player, open a small form (modal or inline) for the user to type a note, and save it to the `bookmarks` table via a server function.

## Phase 3

- [ ] ⏳ **Display & Seek Bookmarks**
  Render the list of bookmarks for the current video sorted by timestamp. Implement the interaction: clicking a bookmark item should trigger the Player to seek to that timestamp.

- [ ] ⏳ **Edit and Delete Bookmarks**
  Add UI controls to edit the text of an existing bookmark or delete it entirely. Implement the corresponding server functions to update the DB.

## Phase 4

- [ ] ⏳ **Timestamp Formatting Utility**
  Create a utility to format seconds into `MM:SS` or `HH:MM:SS`. Apply this to the bookmark list display so users see readable times instead of raw seconds.

- [ ] ⏳ **UI Polish & Responsive Design**
  Refine the styling. Ensure the player maintains aspect ratio. Make the bookmark list scrollable if it gets too long. Ensure the layout stacks correctly on mobile devices.

---

_Last updated by dev0 automation_
