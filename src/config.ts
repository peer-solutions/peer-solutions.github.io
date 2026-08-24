/* ===========================================================================
   Peer Solutions — the one file to edit for anything that isn't a post.

   Names, roles, subjects, meeting details and every external link live here.
   Nothing about the club is hardcoded in a component, so changing any of it
   is a one-line edit in this file.
   =========================================================================== */

export const club = {
  name: 'Peer Solutions',

  tagline:
    'Student tutors helping students, in the subjects that are hardest to go it alone in.',

  // Used for the <meta name="description"> tag and the Instagram link preview.
  description:
    'Peer Solutions is a student-run peer tutoring club offering free help with ' +
    'IB Math, IB Physics and SAT prep. See upcoming sessions and get in touch.',

  subjects: [
    'IB Math 1 & 2',
    'IB Physics 1 & 2',
    'SAT Prep',
    // 'Biology',
    //   ^ Lucy's 25 Feb update advertises "1-on-1 physics, bio, and math
    //     tutoring". Uncomment once she confirms it's a standing offer.
  ],

  // First names only, deliberately. Add last names only if the other families
  // have said that's fine.
  tutors: [
    { name: 'Lucy', role: 'President' },
    { name: 'Autumn', role: 'Social Media Manager' },
    { name: 'Aubrey', role: 'Co-Tutor' },
  ],

  meeting: {
    // ── A note on how specific these are ────────────────────────────────────
    // These carry the real details because the session flyers already print
    // them: "MAP - Walker", "room 202 (Walker)", "Midlothian Library". Being
    // vague here while showing the same facts in an image would not have
    // protected anything.
    //
    // To make the site non-specific, edit the four strings below AND remove
    // the `image:` lines from the two seed posts. Nothing else refers to them.
    //
    // Worth a word with Mr. Walker before this goes live — naming him and the
    // school on an indexed page implies school endorsement.
    regular: 'Tuesdays during MAP — room 202 (Mr. Walker)',
    afterSchool: 'After school at the Midlothian Library',
    detail: "Schedules shift around exams — message us on Instagram to check before you come.",
    sponsor: 'Sponsored by Mr. Walker',
  },

  links: {
    // ── Replace 'TODO' with the real values. ────────────────────────────────
    // Anything left as 'TODO' makes its section render a short "coming soon"
    // note instead of a broken link, so the page is never wrong — just
    // incomplete.
    //
    //   instagram         full URL, e.g. 'https://www.instagram.com/peersolutions/'
    //   youtubeChannelId  starts with 'UC' — from the channel's About page
    //   googleForm        the form's shareable link
    //   googleCalendarId  looks like 'abc123@group.calendar.google.com'
    //                     (Calendar → Settings → Integrate calendar)
    instagram: 'TODO',
    youtubeChannelId: 'TODO',
    googleForm: 'TODO',
    googleCalendarId: 'TODO',
  },
} as const;

/** True when a config link has actually been filled in. */
export function isSet(value: string | undefined): boolean {
  return Boolean(value) && value !== 'TODO';
}

/**
 * A channel's "uploads" playlist is its channel ID with the UC prefix swapped
 * for UU. Embedding that playlist means new uploads appear on the site without
 * anyone committing anything.
 */
export function uploadsPlaylistId(channelId: string): string {
  return 'UU' + channelId.slice(2);
}
