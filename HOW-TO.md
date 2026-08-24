# How to update the Peer Solutions website

Hi Lucy — this is everything you need. You never have to install anything or
use a terminal. It all happens on github.com, and it works fine on your phone.

**The one thing worth knowing up front:** you cannot break the website. If you
make a mistake, the site just keeps showing the last good version until you fix
it. More on that at the bottom.

---

## Posting a session update

1. Go to the repo and open the **`src/content/posts`** folder.
2. Open **`_template.md`** and copy everything above the big comment block.
3. Go back to the `posts` folder. Click **Add file → Create new file**.
4. Name it like this — date first, then a few words, ending in `.md`:

   ```
   2026-09-14-physics-review.md
   ```

5. Paste what you copied, then change the words to match your session.
6. Scroll down, click **Commit changes**.

That's it. The site rebuilds itself and the post is live in about 90 seconds.

---

## The three things to get right

```
---
title: "Unit 5 Group Review"
date: 2026-09-14
upcoming: true
---
```

**`title`** — keep the quote marks around it.

**`date`** — always **year-month-day**, with dashes. `2026-09-14`, not
`9/14/26` and not `Sept 14`. Single-digit months and days need the zero:
`2026-09-04`.

**`upcoming`** — `true` or `false`, lowercase, no quote marks.
- `true` pins it to the top of the page under **Upcoming**
- `false` moves it down under **Recent sessions**

There's also **`summary`** — one or two sentences in quote marks. It's optional,
but the card looks much better with one, so it's worth adding.

The three dashes above and below the block matter. Don't delete them.

---

## Adding a picture

Two steps, and you have to do them in this order.

**First, upload the image.**

1. Open the **`src/assets/posts`** folder.
2. Click **Add file → Upload files**.
3. Drag your image in (or tap to pick it on your phone) and commit.

**Then point your post at it.** Add these two lines to the block at the top of
your post:

```
image: "../../assets/posts/unit-5-review.png"
imageAlt: "Flyer for the Unit 5 group review on September 14 at 3pm in the library"
```

Change `unit-5-review.png` to whatever your file is actually called — it has to
match exactly, including capital letters and the `.png` or `.jpg` at the end.

**`imageAlt`** is a description of what the picture says, for people who use a
screen reader and for anyone whose image doesn't load. Write out the important
words that appear on the flyer — dates, times, place. If you add `image` you
must add `imageAlt` too, or the site won't build.

---

## After a session has happened

Open the post, change `upcoming: true` to `upcoming: false`, and commit. It
moves from **Upcoming** down into **Recent sessions**. The front page shows the
four most recent.

---

## Calendar events

Nothing to do here. Just add the event in **Google Calendar** like you normally
would, on your phone or anywhere else. The website reads the calendar directly,
so it updates on its own. No commit, no waiting.

---

## Watching it go live

After you commit, click the **Actions** tab at the top of the repo. You'll see
your commit with a spinning yellow dot. When it turns into a green tick, the
change is live. It usually takes about 90 seconds.

---

## If something goes wrong

**You will see a red ✗ next to your commit, and GitHub will email you.**

Here is what that actually means:

- **The live website is fine.** It's still showing the last version that
  worked. Visitors don't see anything broken.
- **Nothing is lost.** Your file is saved exactly as you wrote it.
- **You didn't break anything.** This is the site checking your work and
  refusing to publish something that would look wrong.

It happens for small, fixable reasons — a missing quote mark, a date written the
wrong way round, an `image` line without an `imageAlt` line, or an image
filename that doesn't quite match.

**To fix it:** click the red ✗, and read the message. It will name the file and
the exact thing it didn't like. Open that file, fix that thing, commit again.
The red ✗ becomes a green tick and you're done.

If you're stuck, send Dimitri the link to the red ✗ — that page has everything
he needs to see what happened.

---

## Two shortcuts worth knowing

**Press `.`** anywhere in the repo. It opens a full editor in your browser —
much nicer than editing files one at a time, especially the file tree on the
left.

**The Preview tab.** When you're editing a `.md` file, there's a **Preview** tab
above the text box. It shows you roughly how your writing will look. It won't
show the picture or the styling, but it catches typos.
