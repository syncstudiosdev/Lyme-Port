# LyMe - Portfolio

A responsive portfolio site built with plain HTML, CSS, and JavaScript, with Netlify Functions for profile data and the visitor counter. No frontend build step is required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server for a visual preview. Local media works when served over localhost; publish all project media files alongside the site. To test Netlify Functions and the visitor counter locally, install dependencies and run the site with Netlify CLI (`netlify dev`).

## Visitor counter

The fixed counter appears on the Home and Work pages and counts each browser profile once across the site. It stores a randomly generated ID in local storage and sends it to a Netlify Function; the function stores only a SHA-256 hash of that ID in the `lyme-portfolio-views` Netlify Blobs store. The count uses Blobs' default eventual consistency, so new views can take a short time to appear. Open pages refresh the total once per minute while visible. The counter does not store IP addresses or use browser fingerprinting. Different browsers or cleared local storage are counted as new visitors.

Install dependencies with `npm install` and deploy to Netlify. Netlify Blobs is provisioned automatically; no additional storage credentials are needed. A plain static server cannot run this counter because it does not execute Netlify Functions.

Page loads and navigation between pages use a short loading transition that waits for the Discord profile and theme; reduced-motion settings disable the animation.

The home page is arranged as **Home**, **About me**, **What I do**, **Work**, and **Contact**. The Discord banner is used for the home hero when available; without one, the hero uses its gradient background. The dark overlay keeps the text readable.

The fallback theme is black, white, and gray. The loading screen changes to your Discord avatar and derived colors before revealing the page. Game, studio, and other project banners and icons remain in their original colors during fallback; Discord profile colors replace the grayscale theme when available.

## Add work cards

Open `portfolio.js` and find `portfolioConfig.projects`. Copy a project object in the array, paste it as a new entry, and replace its values. Separate project objects with commas, save, then refresh.

Projects are grouped into **Games**, **Studios**, and **Other**. Cards show their **Management**, **Producer**, or **Ownership** category. The home page shows the featured projects, while `work.html` lists every project. Video showcases can play muted in a larger banner preview, with a Watch button over it.

- `displayGroup` - `"game"` for a game card, `"studio"` for a studio card, or `"other"` for a website or community that doesn't fit those groups.
- `category` - `"management"` for projects you helped manage, `"producer"` for projects you produce, or `"ownership"` for games or studios you own. The matching category appears on each card; studio entries may omit it.
- `featured` - set to `true` to show the project on the home page.
- `featuredOrder` - optional number to set the order of featured projects on the home page.
- `tags` - optional array of extra labels to show on the card, e.g. `["Studio", "Discord"]`.
- Projects on `work.html` are randomized on each page load and shown four at a time with automatically generated page tabs and previous/next arrows; featured projects keep their configured order on the home page.
- `title` - game, group, or studio name.
- `role` - your role on the project, such as `"Manager"` or `"Scripter"`.
- `status` - optional lifecycle status: `"active"` or `"retired"`. This is shown in its own badge.
- `releaseStatus` - optional release stage: `"in-dev"` or `"released"`. This is shown beside the lifecycle status. `"in-development"` is accepted as an alias for `"in-dev"`.
- `banner` - optional wide game-card image. If omitted, `image` is used as a backwards-compatible banner; if neither exists, the abstract artwork fallback is shown.
- `pfp` - optional square studio icon displayed over the banner. If omitted or unavailable, the card shows initials.
- `peakCcu`, `totalVisits` - optional values. Use accurate numbers (the card formats numeric values compactly, e.g. `12500` as `12.5K`); empty values display **—**. These values are entered manually and are not fetched live.
- `metrics` - optional array of `{ value, label }` entries for editable card stats, such as `Member Count`, `Users`, or `Subscribers`. Empty values display as **—**.
- `link` - optional public game or project link. Roblox game links are labeled **Play on Roblox**, studio websites **Visit website**, and YouTube links **View channel**.
- `discordLink` - optional Discord invite link.
- `discordLabel` - optional non-clickable label shown instead of a Discord invite button when `discordLink` is empty.
- `video` - optional YouTube URL, direct video URL, or local video path; adds a video button to the banner.
- `videoShowcase` - set to `true` to use the video as the banner preview and show the larger showcase layout.
- `image` - optional existing project image, used as a banner when `banner` is not set.

For example, add a video showcase like this and replace the paths and URL with your own:

```js
{
  displayGroup: "game",
  category: "producer",
  title: "Custom UI System",
  role: "Creator",
  banner: "assets/ui-system-banner.png",
  video: "https://youtu.be/your-video-id",
  videoShowcase: true
}
```

Add a `video` URL or local video path to show a Watch button. The same video field works for other categories if needed.

The home page shows no more than two featured studio cards; all projects are available in the four-card carousel on `work.html`. **View all work** switches from featured projects to that complete carousel in place, and **Back to featured** restores the original view.

Put local images in an `images` folder beside `portfolio.js`, or use an image path that matches where the file is stored. Only include statuses and metrics you can verify. The existing Oathbound entry keeps its name, Manager role, supplied image, and configured status; unknown player counts are not filled in.

## Add a studio or Discord

In `portfolio.js`, add an object to `portfolioConfig.projects` for each studio or Discord. Copy one of the `displayGroup: "studio"` entries (such as SDS or SNC) and set its details:

```js
{
  displayGroup: "studio",
  featured: true,
  featuredOrder: 4,
  title: "Studio name",
  banner: "studio-banner.png",
  pfp: "studio-logo.png",
  tags: ["Studio", "Discord"],
  link: "https://example.com",
  discordLink: "https://discord.gg/example",
},
```

`title` is required. `banner` is the wide card image; `pfp` is the square logo. `tags`, `link`, and `discordLink` are optional. Set `featured: true` and a `featuredOrder` to make it eligible for Home; only the first two featured studio cards are shown there. All studio cards remain on the Work page. Put image files beside `portfolio.js` or use the correct relative path, and separate entries with commas.

## Profile images and links

The navigation and contact profile avatars and the Discord banner are fetched through the Netlify Discord profile function. Set `DISCORD_API_TOKEN` in Netlify's environment variables, and keep `discordUserId` set in `portfolio.js`. The API token is never sent to the browser. The hero portrait uses the local `pfp.jpg` file and its background uses the original grayscale ocean illustration in `hero-ocean.svg`. The Discord banner styles the About background. `webicon.jpg` is the favicon. The site samples one accent color from the avatar and two from the banner, then harmonizes them for the site's color theme. The last successful palette is cached for the current browser tab, so it remains in use during page navigation. The page transition remains visible until profile loading completes or fails.

Set `discordUserId` in `portfolio.js` to link the navigation profile and contact button to your Discord profile and fetch its avatar and banner through Netlify.
Edit `heroRoles` to change the phrases in the hero typewriter, and `heroSocials.youtube` / `heroSocials.tiktok` to change those icon links. The Discord icon links to the profile selected by `discordUserId`. Replace `pfp.jpg` to change the hero portrait.
Edit `profileQuote` in `portfolio.js` to change the quoted bio shown on the profile card in Contact.

## Customize the About widgets

Edit `portfolioConfig.about` in `portfolio.js`:

- `description` - the paragraph shown beneath **About me**.
- `timeZone` - an IANA timezone such as `"America/Los_Angeles"` or `"Europe/London"`. The analog and digital clocks update automatically.
- `servers` - an array of `{ name, description, icon, banner, online, members, link, linkLabel }` entries. `name` is required; the other fields are optional. `icon` and `banner` are image paths relative to the site files. `online` and `members` are displayed as configured; leave the array empty until you add your own servers.
- `music` - set `title`, `artist`, `artwork`, and `source` for the player. Use a Spotify track URL to show Spotify's player or a local audio file (such as an MP3) for the full file. Playback time and seeking sync with the timeline, and audio keeps playing while visitors scroll. The site attempts autoplay, but browsers may require visitors to press play. For audio files, `source` can be a relative file path or an HTTP(S) URL. Only use audio you have permission to publish.

For example:

```js
about: {
  description: "A short introduction about me.",
  timeZone: "America/Los_Angeles",
  servers: [
    {
      name: "My community",
      description: "A place for players and creators.",
      icon: "images/community.png",
      banner: "images/community-banner.jpg",
      online: "882",
      members: "9,831",
      link: "https://example.com/community",
      linkLabel: "Join server",
    },
  ],
  music: {
    title: "Track title",
    artist: "Artist",
    artwork: "images/track-cover.jpg",
    source: "audio/track.mp3",
  },
},
```

## Customize

The page content and responsive layout live in `index.html` and `styles.css`; no framework or package install is needed. Add only social/contact links that you want to publish and can verify.
