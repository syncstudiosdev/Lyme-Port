const portfolioConfig = {
  // Used to link directly to the Discord profile.
  discordUserId: "1270007167541575854",
  discordProfileEndpoint: "/.netlify/functions/discord-profile",
  projects: [
    // Set hidden: true to show the private-project overlay. Game stats are editable below.
    // PROJECT TEMPLATE: copy this object, then replace the example values.
//

//   {
//     category: "ownership",
//     displayGroup: "game",
//     title: "Slime : Origin",
//     role: "Owner",
//     status: "Active", // optional lifecycle status: "active" or "retired"
//     banner: "slime.png",
//     pfp: "slime.png",
//     technology: "",
//     peakCcu: "",
//     totalVisits: "",
//     link: "",
//     discordLink: "https://discord.gg/KYDerHx588",

//   },
    
    {
      category: "management",
      displayGroup: "game",
      featured: true,
      featuredOrder: 2,
      title: "Oathbound",
      hidden: true,
      role: "Manager",
      status: "Active",
      banner: "oathboundbanner.png",
      pfp: "oathboundpfp.png",
      peakCcu: "",
      totalVisits: "",
      link: "",
      discordLink: "https://discord.gg/u4BpEerU6H"
    },

    {
      category: "management",
      displayGroup: "game",
      featured: true,
      featuredOrder: 3,
      title: "Wizardry",
      hidden: true,
      role: "Community Manager",
      status: "Active",
      banner: "Wizardrybanner.jpg",
      pfp: "Wizardry.webp",
      peakCcu: "",
      totalVisits: "",
      link: "",
      discordLink: "https://discord.gg/qnJD8cjkE5"
    },

        {
      category: "management",
      displayGroup: "game",
      title: "+1 Cut Grass Adventure",
      role: "Content Creator Collector",
      status: "Active",
      banner: "+1cut.png",
      pfp: "+1cut.png",
      peakCcu: "13k+",
      totalVisits: "75m+",
      link: "https://www.roblox.com/games/90086669327265/1-Cut-Grass-Adventure",
      discordLink: "https://discord.gg/nN9aPzXcau"
    },

    {
      category: "management",
      displayGroup: "game",
      title: "Veridian Sea",
      hidden: true,
      role: "Content Creator Manager",
      status: "Active",
      banner: "vsbanner.png",
      pfp: "veridiansea.jpg",
      peakCcu: "",
      totalVisits: "",
      link: "",
      discordLink: "https://discord.gg/nFXRUDYcKf"
    },

    {
      category: "management",
      displayGroup: "other",
      title: "Masked.bio",
      hidden: true,
      role: "Platform Coordinator",
      status: "Active",
      metrics: [
        { value: "", label: "Users" },
        { value: "", label: "Member Count" },
      ],
      banner: "maskedbiobanner.gif",
      pfp: "maskedbio.webp",
      link: "https://masked.bio/",
      discordLink: "https://discord.gg/A2hSqQhj28"
    },

    {
      category: "management",
      displayGroup: "other",
      title: "EX Gang",
      role: "Server Manager",
      status: "Active",
      metrics: [
        { value: "450k+", label: "Subscribers" },
        { value: "40k+", label: "Member Count" },
      ],
      banner: "exgangbanner.png",
      pfp: "exgangpfp.png",
      link: "https://www.youtube.com/channel/UCLLnijhbtcfSDWgI_IQx5tw",
      discordLink: "https://discord.gg/k29qYq662w"
    },

    {
      category: "management",
      displayGroup: "other",
      title: "Ikari No Shisha",
      role: "Operator",
      status: "Retired",
      metrics: [
        { value: "40k+", label: "Member Count" },
      ],
      banner: "ikaribanner.png",
      pfp: "ikari.gif",
      link: "https://aotrcarry.com/",
      discordLink: "https://discord.gg/JM8d2ghhWs"
    },

    {
      category: "management",
      displayGroup: "game",
      featured: true,
      featuredOrder: 1,
      title: "Anime Imperial",
      role: "Assistant Manager",
      status: "Active",
      banner: "aimpbanner.png",
      pfp: "aimppfp.png",
      peakCcu: "",
      totalVisits: "",
      link: "",
      discordLink: "https://discord.gg/fuqUrvSFfA"
    },

    {
      category: "management",
      displayGroup: "game",
      featured: true,
      featuredOrder: 4,
      title: "Dimension Piece",
      role: "Community Manager",
      status: "Active",
      banner: "dimensionbanner.png",
      pfp: "dimensionpiece.png",
      peakCcu: "",
      totalVisits: "",
      link: "",
      discordLink: "https://discord.gg/rentTrnqkJ"
    },

    // Edit studio metric values and labels here; empty values display as placeholders.
    {
      category: "producer",
      displayGroup: "studio",
      featured: true,
      featuredOrder: 6,
      title: "Overtake Studios",
      role: "Game Producer",
      status: "Retired",
      banner: "overtakebanner.png",
      pfp: "overtakepfp.png",
      metrics: [
        { value: "10k+", label: "Peak CCU" },
        { value: "8M+", label: "Visits" },
        { value: "5k+", label: "Monthly plays" },
      ],
      link: "https://ovtk.cc/",
      discordLink: "https://discord.gg/ZD2uQmeHcW"
    },

    {
      category: "management",
      displayGroup: "studio",
      featured: true,
      featuredOrder: 4,
      title: "Sushi Deluxe Studios",
      role: "Server Management",
      status: "Active",
      metrics: [
        { value: "10k+", label: "Playing now" },
        { value: "112m+", label: "Visits" },
        { value: "600k+", label: "Monthly plays" },
      ],
      banner: "SDS.png",
      pfp: "SDS.png",
      link: "https://sushideluxe.gg/",
      discordLink: "https://discord.gg/P94yDbt44A",
    },

    {
      category: "management",
      displayGroup: "studio",
      featured: true,
      featuredOrder: 5,
      title: "SNC Management",
      role: "Server Lead",
      status: "Active",
      metrics: [
        { value: "10+", label: "Games Managed" },
      ],
      banner: "sncbanner.png",
      pfp: "sncpfp.png",
      discordLink: "https://discord.gg/ZEE2VaSU9r"
    },

    {
      category: "producer",
      displayGroup: "studio",
      featured: true,
      featuredOrder: 8,
      title: "ACT2",
      role: "Game Designer",
      status: "Active",
      metrics: [
        { value: "", label: "Playing now" },
        { value: "", label: "Visits" },
        { value: "", label: "Monthly plays" },
      ],
      pfp: "act2.png",
      banner: "act2banner.jpg",
      link: "https://www.act2studios.co/",
      discordLink: "",
    },

    {
      category: "management",
      displayGroup: "other",
      featured: true,
      featuredOrder: 7,
      title: "Fame",
      role: "Director",
      status: "Active",
      metrics: [
        { value: "1k+", label: "Member Count" },
      ],
      banner: "famebanner.gif",
      pfp: "Fame.png",
      tags: ["Exclusive Networking Community"],
      discordLabel: "Exclusive Networking Server",
    },

  ],
};

const projectCategories = {
  management: "Management",
  producer: "Producer",
  ownership: "Ownership",
};

const randomizedProjects = [...portfolioConfig.projects];
for (let index = randomizedProjects.length - 1; index > 0; index -= 1) {
  const swapIndex = Math.floor(Math.random() * (index + 1));
  [randomizedProjects[index], randomizedProjects[swapIndex]] = [randomizedProjects[swapIndex], randomizedProjects[index]];
}

const gameProjectGroup = document.querySelector("#game-project-group");
const studioProjectGroup = document.querySelector("#studio-project-group");
const otherProjectGroup = document.querySelector("#other-project-group");
const gameProjectGrid = document.querySelector("#game-project-grid");
const studioProjectGrid = document.querySelector("#studio-project-grid");
const otherProjectGrid = document.querySelector("#other-project-grid");
const projectGroups = document.querySelector("#project-groups");
const emptyWork = document.querySelector("#empty-work");
const isWorkPage = document.body.dataset.page === "work";
const navLink = document.querySelector("#nav-discord-link");
const contactLink = document.querySelector("#contact-discord-link");
const contactProfileLink = document.querySelector("#contact-profile");
const videoModal = document.querySelector("#video-modal");
const videoFrame = document.querySelector("#video-frame");

function safeExternalLink(element, url) {
  if (!url) return;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
    element.href = parsed.href;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.hidden = false;
  } catch {
    return;
  }
}

function updatePortfolio() {
  gameProjectGrid.replaceChildren();
  studioProjectGrid.replaceChildren();
  otherProjectGrid.replaceChildren();
  const validProjects = randomizedProjects.filter((project) =>
    Object.prototype.hasOwnProperty.call(projectCategories, project.category)
      || (!project.category && project.displayGroup === "studio"));
  const projects = isWorkPage
    ? validProjects
    : (() => {
      const sortFeaturedFirst = (first, second) => {
        const firstOrder = first.featured === true ? first.featuredOrder : Number.POSITIVE_INFINITY;
        const secondOrder = second.featured === true ? second.featuredOrder : Number.POSITIVE_INFINITY;
        return (firstOrder ?? Number.POSITIVE_INFINITY) - (secondOrder ?? Number.POSITIVE_INFINITY);
      };
      const visibleProjects = portfolioConfig.projects.filter((project) =>
        validProjects.includes(project) && project.hidden !== true);
      const games = visibleProjects
        .filter((project) => project.displayGroup === "game")
        .sort(sortFeaturedFirst)
        .slice(0, 3);
      const studios = visibleProjects
        .filter((project) => project.displayGroup === "studio")
        .sort(sortFeaturedFirst)
        .slice(0, 2);
      return [...games, ...studios];
    })();

  for (const project of projects) {
    const card = document.querySelector("#project-card-template").content.firstElementChild.cloneNode(true);
    card.classList.add(`project-card--${project.category}`, `project-card--${project.displayGroup}`);
    const isStudio = project.displayGroup === "studio";
    const isOther = project.displayGroup === "other";
    const hasProfileIdentity = isStudio || isOther;
    const isVideoShowcase = project.videoShowcase === true;
    if (isVideoShowcase) card.classList.add("project-card--video-showcase");
    card.querySelector(".project-title").textContent = project.title || "Untitled project";

    const isRobloxLink = /^https?:\/\/(?:www\.)?roblox\.com\//i.test(project.link || "");
    const hasYoutubePlatform = [project.link, project.video].some((url) =>
      /^https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\//i.test(url || ""));
    const projectType = project.displayGroup === "game"
      ? "Game"
      : isStudio ? "Studio" : "Community";
    const platformTags = [
      ...(project.displayGroup === "game" || isRobloxLink ? ["Roblox"] : []),
      ...(project.discordLink || project.discordLabel ? ["Discord"] : []),
      ...(hasYoutubePlatform ? ["YouTube"] : []),
    ];
    const tagList = card.querySelector(".project-tag-list");
    const tags = [
      ...platformTags.map((label) => ({ label, className: "project-platform-tag" })),
      { label: projectType, className: "project-type-tag" },
      ...(Array.isArray(project.tags) ? project.tags : [])
        .filter((tag) => typeof tag === "string" && tag.trim())
        .map((label) => ({ label, className: "project-custom-tag" })),
    ];
    tagList.replaceChildren();
    for (const tag of tags) {
      const tagChip = document.createElement("span");
      tagChip.className = `project-tag ${tag.className}`;
      tagChip.textContent = tag.label;
      tagList.append(tagChip);
    }

    const banner = card.querySelector(".banner-image");
    const bannerUrl = project.banner || project.image;
    if (bannerUrl && !isVideoShowcase) {
      banner.src = bannerUrl;
      banner.alt = `${project.title || "Project"} banner`;
      banner.hidden = false;
      card.querySelector(".banner-placeholder").hidden = true;
      banner.addEventListener("error", () => {
        banner.hidden = true;
        card.querySelector(".banner-placeholder").hidden = false;
      }, { once: true });
    }

    const pfp = card.querySelector(".project-pfp");
    const projectIdentity = card.querySelector(".project-banner-identity");
    if (hasProfileIdentity && !isVideoShowcase) {
      projectIdentity.hidden = false;
      card.querySelector(".project-banner-name").textContent = project.title || "Untitled project";
    }
    if (project.pfp && hasProfileIdentity && !isVideoShowcase) {
      pfp.src = project.pfp;
      pfp.alt = `${project.title || "Project"} profile picture`;
      pfp.hidden = false;
      card.querySelector(".project-monogram").hidden = true;
      pfp.addEventListener("error", () => {
        pfp.hidden = true;
        card.querySelector(".project-monogram").hidden = false;
      }, { once: true });
    }
    card.querySelector(".project-monogram").textContent = (project.title || "Ly").slice(0, 2).toUpperCase();
    if (isVideoShowcase) {
      pfp.hidden = true;
      projectIdentity.hidden = true;
      card.querySelector(".project-monogram").hidden = true;
      if (project.video) {
        const previewUrl = new URL(project.video, window.location.href);
        const youtubeId = previewUrl.hostname.endsWith("youtube.com")
          ? previewUrl.searchParams.get("v")
          : previewUrl.hostname === "youtu.be" ? previewUrl.pathname.slice(1) : null;
        if (youtubeId) {
          const preview = card.querySelector(".asset-video-embed");
          preview.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${encodeURIComponent(youtubeId)}&playsinline=1`;
          preview.hidden = false;
          card.querySelector(".banner-placeholder").hidden = true;
        } else if (["https:", "http:", "file:"].includes(previewUrl.protocol)) {
          const preview = card.querySelector(".asset-video-preview");
          preview.src = previewUrl.href;
          preview.hidden = false;
          card.querySelector(".banner-placeholder").hidden = true;
          preview.addEventListener("error", () => {
            preview.hidden = true;
            card.querySelector(".banner-placeholder").hidden = false;
          }, { once: true });
        }
      }
    }

    if (project.role) {
      const role = card.querySelector(".project-role");
      role.textContent = project.role;
      role.hidden = false;
    }

    const attribution = card.querySelector(".project-attribution");
    if (project.attribution) {
      attribution.textContent = project.attribution;
      attribution.hidden = false;
    }

    const metricDefinitions = Array.isArray(project.metrics)
      ? project.metrics
      : [
        { value: project.peakCcu, label: "Peak CCU" },
        { value: project.totalVisits, label: "Visits" },
      ];
    const metrics = card.querySelector(".game-metrics");
    for (const definition of metricDefinitions) {
      if (!definition || typeof definition.label !== "string") continue;
      const label = definition.label.trim();
      const metricValue = definition.value;
      const hasMetricValue = metricValue !== undefined && metricValue !== null && metricValue !== "";
      if (!label || (!hasMetricValue
        && project.displayGroup !== "game"
        && project.displayGroup !== "studio"
        && project.displayGroup !== "other")) continue;

      const metric = document.createElement("div");
      metric.className = "game-metric";
      const value = document.createElement("strong");
      const caption = document.createElement("span");
      const numericValue = Number(metricValue);
      value.textContent = !hasMetricValue
        ? "—"
        : Number.isFinite(numericValue)
          ? new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(numericValue)
          : String(metricValue);
      caption.textContent = label;
      metric.append(value, caption);
      metrics.append(metric);
    }

    const projectLink = card.querySelector(".project-link");
    safeExternalLink(projectLink, project.link);
    if (!projectLink.hidden) {
      const linkLabel = projectLink.querySelector(".project-link-label");
      const isYoutubeLink = /^https?:\/\/(?:www\.)?youtube\.com\//i.test(project.link);
      const isWebsiteGroup = isStudio || isOther;
      linkLabel.textContent = project.displayGroup === "game" && isRobloxLink
        ? "Play on Roblox"
        : isWebsiteGroup && isYoutubeLink ? "View channel"
          : isWebsiteGroup ? "Visit website" : "View project";
    }
    safeExternalLink(card.querySelector(".discord-server-link"), project.discordLink);
    const discordLabel = card.querySelector(".discord-server-label");
    if (project.discordLabel && !project.discordLink) {
      discordLabel.textContent = project.discordLabel;
      discordLabel.hidden = false;
    }
    const cardDetails = card.querySelector(".game-card-details");
    cardDetails.hidden = metrics.children.length === 0
      && card.querySelector(".project-link").hidden
      && card.querySelector(".discord-server-link").hidden
      && !isStudio;
    if (project.video) {
      const trigger = card.querySelector(".video-trigger");
      trigger.hidden = false;
      trigger.addEventListener("click", () => openVideo(project.video));
    }
    if (project.hidden === true) {
      card.classList.add("project-card--private");
      card.setAttribute("aria-label", "Private project");
      card.querySelector(".game-banner").setAttribute("aria-hidden", "true");
      cardDetails.setAttribute("aria-hidden", "true");
      card.querySelectorAll("a, button").forEach((control) => {
        control.tabIndex = -1;
        control.removeAttribute("href");
      });
      card.querySelector(".private-overlay").hidden = false;
    }
    const projectGrid = isStudio ? studioProjectGrid : isOther ? otherProjectGrid : gameProjectGrid;
    projectGrid.append(card);
  }

  gameProjectGroup.hidden = !projects.some((project) => project.displayGroup === "game");
  studioProjectGroup.hidden = !projects.some((project) => project.displayGroup === "studio");
  otherProjectGroup.hidden = !projects.some((project) => project.displayGroup === "other");
  emptyWork.hidden = projects.length > 0;
  observeReveals(projectGroups);
}

function openVideo(url) {
  let parsed;
  try {
    parsed = new URL(url, window.location.href);
  } catch {
    return;
  }
  const youtubeId = parsed.hostname.endsWith("youtube.com") ? parsed.searchParams.get("v") : null;
  const shortYoutubeId = parsed.hostname === "youtu.be" ? parsed.pathname.slice(1) : null;
  const videoId = youtubeId || shortYoutubeId;
  videoFrame.replaceChildren();

  if (videoId) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`;
    iframe.title = "Project video";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    videoFrame.append(iframe);
  } else if (["https:", "http:", "file:"].includes(parsed.protocol)) {
    const video = document.createElement("video");
    video.src = parsed.href;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    videoFrame.append(video);
  } else {
    return;
  }

  videoModal.hidden = false;
  document.querySelector(".video-close").focus();
  document.body.classList.add("modal-open");
}

function closeVideo() {
  videoModal.hidden = true;
  videoFrame.replaceChildren();
  document.body.classList.remove("modal-open");
}

function setAvatar(image, fallback, url, name) {
  if (!url) {
    image.hidden = true;
    fallback.hidden = false;
    return Promise.resolve(false);
  }
  image.alt = `${name}’s profile picture`;
  image.hidden = false;
  fallback.hidden = true;

  return new Promise((resolve) => {
    let timeoutId;
    const finish = (loaded) => {
      window.clearTimeout(timeoutId);
      image.onload = null;
      image.onerror = null;
      if (!loaded) {
        image.hidden = true;
        fallback.hidden = false;
      }
      resolve(loaded);
    };
    image.onload = () => finish(true);
    image.onerror = () => {
      console.error("Unable to load Discord profile avatar");
      finish(false);
    };
    timeoutId = window.setTimeout(() => {
      console.error("Timed out loading Discord profile avatar");
      finish(false);
    }, 12000);
    image.src = url;
    if (image.complete) {
      if (image.naturalWidth > 0) finish(true);
      else {
        console.error("Unable to load Discord profile avatar");
        finish(false);
      }
    }
  });
}

function configureDiscordLinks() {
  const userId = portfolioConfig.discordUserId.trim();
  if (!/^\d{17,20}$/.test(userId)) return;

  const profileUrl = `https://discord.com/users/${encodeURIComponent(userId)}`;
  for (const link of [navLink, contactLink, contactProfileLink]) {
    if (link) safeExternalLink(link, profileUrl);
  }
  const label = document.querySelector("#contact-discord-label");
  if (label) label.textContent = "Open Discord profile";
  const note = document.querySelector("#contact-discord-note");
  if (note) note.textContent = "Send a message through my Discord profile.";
}

function loadProfileAvatar(avatarUrl) {
  const navName = document.querySelector("#nav-discord-name");
  const contactName = document.querySelector("#contact-discord-name");
  const displayName = contactName ? contactName.textContent : navName ? navName.textContent : "Discord profile";
  const navAvatar = document.querySelector("#nav-avatar");
  const navFallback = document.querySelector("#nav-avatar-fallback");
  const contactAvatar = document.querySelector("#contact-avatar");
  const contactFallback = document.querySelector("#contact-avatar-fallback");
  const avatarLoads = [];
  if (navAvatar && navFallback) avatarLoads.push(setAvatar(navAvatar, navFallback, avatarUrl, displayName));
  if (contactAvatar && contactFallback) {
    avatarLoads.push(setAvatar(contactAvatar, contactFallback, avatarUrl, displayName));
  }

  return Promise.all(avatarLoads);
}

function loadProfileBanner(bannerUrl) {
  loadHeroBanner(bannerUrl);
  const image = document.querySelector("#profile-banner-image");
  if (!image) return Promise.resolve(Boolean(bannerUrl));
  const banner = image.closest(".profile-banner");
  if (!bannerUrl) {
    image.hidden = true;
    image.removeAttribute("src");
    banner.classList.remove("has-custom-banner");
    return Promise.resolve(false);
  }

  return new Promise((resolve) => {
    let timeoutId;
    const finish = (loaded) => {
      window.clearTimeout(timeoutId);
      image.onload = null;
      image.onerror = null;
      if (!loaded) {
        image.hidden = true;
        image.removeAttribute("src");
        banner.classList.remove("has-custom-banner");
        loadHeroBanner();
      }
      resolve(loaded);
    };
    image.onload = () => finish(true);
    image.onerror = () => {
      console.error(`Unable to load profile banner image: ${bannerUrl}`);
      finish(false);
    };
    timeoutId = window.setTimeout(() => {
      console.error("Timed out loading Discord profile banner");
      finish(false);
    }, 12000);
    image.hidden = false;
    banner.classList.add("has-custom-banner");
    image.src = bannerUrl;
    if (image.complete) {
      if (image.naturalWidth > 0) finish(true);
      else {
        console.error(`Unable to load profile banner image: ${bannerUrl}`);
        finish(false);
      }
    }
  });
}

function loadHeroBanner(bannerUrl) {
  if (!bannerUrl) {
    document.documentElement.style.setProperty("--hero-banner-image", "none");
    return;
  }
  const safeUrl = bannerUrl.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  document.documentElement.style.setProperty("--hero-banner-image", `url("${safeUrl}")`);
}

function extractImageColors(imageUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    const timeoutId = window.setTimeout(() => {
      image.onload = null;
      image.onerror = null;
      reject(new Error("Timed out reading a Discord image for theme colors"));
    }, 12000);
    image.onload = () => {
      window.clearTimeout(timeoutId);
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 48;
        canvas.height = 48;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) throw new Error("Canvas is unavailable for Discord theme colors");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        const buckets = new Map();
        for (let index = 0; index < pixels.length; index += 4) {
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          const alpha = pixels[index + 3];
          const high = Math.max(red, green, blue);
          const low = Math.min(red, green, blue);
          if (alpha < 200 || high < 35 || low > 238 || high - low < 24) continue;

          const key = `${red >> 3},${green >> 3},${blue >> 3}`;
          const bucket = buckets.get(key) || { red: 0, green: 0, blue: 0, count: 0 };
          bucket.red += red;
          bucket.green += green;
          bucket.blue += blue;
          bucket.count += 1;
          buckets.set(key, bucket);
        }

        const colors = [...buckets.values()]
          .map((bucket) => {
            const rgb = [
              Math.round(bucket.red / bucket.count),
              Math.round(bucket.green / bucket.count),
              Math.round(bucket.blue / bucket.count),
            ];
            const saturation = (Math.max(...rgb) - Math.min(...rgb)) / Math.max(...rgb);
            return { rgb, count: bucket.count, saturation };
          })
          .sort((first, second) =>
            second.count * (0.65 + second.saturation) - first.count * (0.65 + first.saturation)
          );
        resolve(colors);
      } catch (error) {
        reject(error);
      }
    };
    image.onerror = () => {
      window.clearTimeout(timeoutId);
      reject(new Error("Unable to load a Discord image for theme colors"));
    };
    image.src = imageUrl;
  });
}

function chooseImageColors(colors, count) {
  const selected = [];
  for (const color of colors) {
    const distinct = selected.every((other) =>
      Math.sqrt(color.rgb.reduce((sum, channel, index) =>
        sum + (channel - other.rgb[index]) ** 2, 0
      )) >= 65
    );
    if (distinct) selected.push(color);
    if (selected.length === count) break;
  }
  return selected.map((color) => color.rgb);
}

function rgbToHsl([red, green, blue]) {
  const values = [red, green, blue].map((channel) => channel / 255);
  const low = Math.min(...values);
  const high = Math.max(...values);
  const delta = high - low;
  let hue = 0;
  const lightness = (high + low) / 2;
  let saturation = 0;

  if (delta) {
    saturation = delta / (1 - Math.abs(2 * lightness - 1));
    if (high === values[0]) hue = ((values[1] - values[2]) / delta) % 6;
    else if (high === values[1]) hue = (values[2] - values[0]) / delta + 2;
    else hue = (values[0] - values[1]) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return [hue, saturation, lightness];
}

function hslToRgb([hue, saturation, lightness]) {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const section = hue / 60;
  const secondary = chroma * (1 - Math.abs(section % 2 - 1));
  const [red, green, blue] = section < 1 ? [chroma, secondary, 0]
    : section < 2 ? [secondary, chroma, 0]
      : section < 3 ? [0, chroma, secondary]
        : section < 4 ? [0, secondary, chroma]
          : section < 5 ? [secondary, 0, chroma]
            : [chroma, 0, secondary];
  const offset = lightness - chroma / 2;
  return [red, green, blue].map((channel) => Math.round((channel + offset) * 255));
}

function applyThemePalette() {
  const root = document.documentElement;
  root.style.setProperty("--accent", "#ff6878");
  root.style.setProperty("--accent-rgb", "255, 104, 120");
  root.style.setProperty("--accent-secondary", "#ff9a91");
  root.style.setProperty("--accent-secondary-rgb", "255, 154, 145");
  root.style.setProperty("--page", "#100b10");
  root.style.setProperty("--panel", "#1d1319");
}

function restoreCachedDiscordTheme() {
  const cacheKey = `discord-theme-${portfolioConfig.discordUserId}`;
  try {
    const cachedValue = sessionStorage.getItem(cacheKey);
    if (!cachedValue) return false;
    const cached = JSON.parse(cachedValue);
    if (!cached || typeof cached !== "object") return false;
    const colors = [cached.avatarAccent, cached.bannerAccent, cached.bannerShade];
    if (cached.userId !== portfolioConfig.discordUserId
      || !Number.isFinite(cached.sharedHue) || cached.sharedHue < 0 || cached.sharedHue > 360
      || !Array.isArray(colors)
      || colors.some((color) => !Array.isArray(color) || color.length !== 3
        || color.some((channel) => !Number.isInteger(channel) || channel < 0 || channel > 255))) {
      return false;
    }

    applyThemePalette(cached);
    document.body.classList.add("discord-theme-ready");
    return true;
  } catch (error) {
    console.warn("Unable to restore the cached Discord theme:", error);
    return false;
  }
}

async function applyDiscordTheme(avatarUrl, bannerUrl) {
  try {
    const [avatarColors, bannerColors] = await Promise.all([
      extractImageColors(avatarUrl),
      extractImageColors(bannerUrl),
    ]);
    const avatar = chooseImageColors(avatarColors, 1)[0];
    const [bannerPrimary, bannerSecondary] = chooseImageColors(bannerColors, 2);
    if (!avatar || !bannerPrimary || !bannerSecondary) return false;

    const hues = [avatar, bannerPrimary, bannerSecondary].map((color) => rgbToHsl(color)[0]);
    const radians = hues.map((hue) => hue * Math.PI / 180);
    const sharedHue = (Math.atan2(
      radians.reduce((sum, angle) => sum + Math.sin(angle), 0),
      radians.reduce((sum, angle) => sum + Math.cos(angle), 0)
    ) * 180 / Math.PI + 360) % 360;
    const palette = [avatar, bannerPrimary, bannerSecondary].map((color, index) => {
      const [hue, saturation] = rgbToHsl(color);
      const hueDifference = ((sharedHue - hue + 540) % 360) - 180;
      return hslToRgb([
        (hue + hueDifference * 0.16 + 360) % 360,
        Math.max(0.48, Math.min(0.82, saturation)),
        [0.68, 0.76, 0.56][index],
      ]);
    });
    const [avatarAccent, bannerAccent, bannerShade] = palette;
    const theme = {
      userId: portfolioConfig.discordUserId,
      avatarAccent,
      bannerAccent,
      bannerShade,
      sharedHue,
    };
    applyThemePalette(theme);
    try {
      sessionStorage.setItem(`discord-theme-${portfolioConfig.discordUserId}`, JSON.stringify(theme));
    } catch (error) {
      console.warn("Unable to cache the Discord theme:", error);
    }
    return true;
  } catch (error) {
    console.warn("Unable to derive the theme from Discord images:", error);
    return false;
  }
}

async function loadDiscordProfile() {
  const userId = portfolioConfig.discordUserId.trim();
  if (!/^\d{17,20}$/.test(userId)) {
    await Promise.all([loadProfileAvatar(), loadProfileBanner()]);
    return;
  }

  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);
    let profile;
    try {
      const response = await fetch(
        `${portfolioConfig.discordProfileEndpoint}?id=${encodeURIComponent(userId)}`,
        { headers: { Accept: "application/json" }, signal: controller.signal }
      );
      if (!response.ok) throw new Error(`Discord profile request failed: ${response.status}`);
      profile = await response.json();
    } finally {
      window.clearTimeout(timeoutId);
    }

    if (profile.username) {
      for (const name of document.querySelectorAll("#nav-discord-name, #contact-discord-name")) {
        name.textContent = profile.displayName || profile.username;
      }
      const username = document.querySelector("#contact-discord-username");
      if (username) username.textContent = `@${profile.username}`;
    }

    const pendingLoads = [
      loadProfileAvatar(profile.avatarUrl),
      loadProfileBanner(profile.bannerUrl),
      profile.avatarUrl && profile.bannerUrl
        ? applyDiscordTheme(profile.avatarUrl, profile.bannerUrl)
        : Promise.resolve(false),
    ];
    const [, , themeApplied] = await Promise.all(pendingLoads);
    if (themeApplied) document.body.classList.add("discord-theme-ready");
  } catch (error) {
    console.warn(error);
    await Promise.all([loadProfileAvatar(), loadProfileBanner()]);
  }
}

function enableProfileTilt() {
  const profile = document.querySelector(".contact-profile");
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!profile || !hasFinePointer.matches || prefersReducedMotion.matches) return;

  let resetTimeout;
  const resetTilt = () => {
    if (resetTimeout !== undefined) window.clearTimeout(resetTimeout);
    profile.style.setProperty("--profile-tilt-x", "0deg");
    profile.style.setProperty("--profile-tilt-y", "0deg");
    resetTimeout = window.setTimeout(() => {
      profile.classList.remove("is-tilting");
      resetTimeout = undefined;
    }, 180);
  };

  profile.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    if (resetTimeout !== undefined) {
      window.clearTimeout(resetTimeout);
      resetTimeout = undefined;
    }

    const bounds = profile.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    profile.classList.add("is-tilting");
    profile.style.setProperty("--profile-tilt-x", `${(-y * 12).toFixed(2)}deg`);
    profile.style.setProperty("--profile-tilt-y", `${(x * 14).toFixed(2)}deg`);
  });
  profile.addEventListener("pointerleave", resetTilt);
  profile.addEventListener("pointercancel", resetTilt);
}

function enablePageTransitions() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isNavigating = false;

  document.addEventListener("click", (event) => {
    if (prefersReducedMotion.matches || event.defaultPrevented || event.button !== 0
      || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;

    event.preventDefault();
    if (isNavigating) return;
    isNavigating = true;
    document.body.classList.add("page-leaving");
    window.setTimeout(() => window.location.assign(destination.href), 520);
  });

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    document.body.classList.remove("page-leaving");
    document.body.classList.add("page-returning");
    window.setTimeout(() => document.body.classList.remove("page-returning"), 800);
  });
}

function observeReveals(root = document) {
  const items = root.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

function animateHeroStats() {
  const numbers = [...document.querySelectorAll(".hero-stat-card strong[data-count]")];
  if (numbers.length === 0) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderFinalValue = (element, target) => {
    element.textContent = `${target}${element.dataset.suffix || ""}`;
  };
  const animate = (element) => {
    const target = Number(element.dataset.count);
    if (!Number.isFinite(target) || target < 0) return;
    if (prefersReducedMotion) {
      renderFinalValue(element, target);
      return;
    }

    const suffix = element.dataset.suffix || "";
    const duration = target <= 10 ? 1400 : 1800;
    let startTime;
    const tick = (time) => {
      if (startTime === undefined) startTime = time;
      const progress = Math.min(1, (time - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 2.2);
      element.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        renderFinalValue(element, target);
      }
    };
    window.requestAnimationFrame(tick);
  };

  if (!prefersReducedMotion) {
    numbers.forEach((element) => {
      const target = Number(element.dataset.count);
      if (Number.isFinite(target) && target >= 0) {
        element.setAttribute("aria-label", `${target}${element.dataset.suffix || ""}`);
        element.textContent = `0${element.dataset.suffix || ""}`;
      }
    });
  }

  if (!("IntersectionObserver" in window)) {
    numbers.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      animate(entry.target);
      currentObserver.unobserve(entry.target);
    }
  }, { threshold: 0.4 });
  numbers.forEach((element) => observer.observe(element));
}

function trackActiveNavigation() {
  const sections = [...document.querySelectorAll("main > section[id]")];
  const navLinks = [...document.querySelectorAll("#nav-links a")];
  if (!sections.length || !navLinks.length) return;

  const updateSection = () => {
    const marker = window.innerHeight * 0.5;
    let activeSection = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > marker) break;
      activeSection = section;
    }
    if (document.body.dataset.section !== activeSection.id) {
      document.body.dataset.section = activeSection.id;
    }

    for (const link of navLinks) {
      const target = new URL(link.href, window.location.href);
      const targetSection = target.hash.slice(1) || (target.pathname === window.location.pathname ? "work" : "");
      if (target.pathname === window.location.pathname && targetSection === activeSection.id) {
        const current = target.hash ? "location" : "page";
        if (link.getAttribute("aria-current") !== current) link.setAttribute("aria-current", current);
      } else if (link.hasAttribute("aria-current")) {
        link.removeAttribute("aria-current");
      }
    }
  };

  window.addEventListener("scroll", updateSection, { passive: true });
  window.addEventListener("resize", updateSection);
  window.addEventListener("hashchange", updateSection);
  updateSection();
}

document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isOpen = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isOpen));
  button.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  document.querySelector("#nav-links").classList.toggle("is-open", !isOpen);
});

document.querySelectorAll("#nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    document.querySelector("#nav-links").classList.remove("is-open");
  });
});

document.querySelector(".video-close").addEventListener("click", closeVideo);
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) closeVideo();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !videoModal.hidden) closeVideo();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
updatePortfolio();
observeReveals();
animateHeroStats();
trackActiveNavigation();
enableProfileTilt();
enablePageTransitions();
restoreCachedDiscordTheme();
loadDiscordProfile().catch((error) => {
  console.error("Unable to initialize the Discord profile:", error);
});
configureDiscordLinks();
