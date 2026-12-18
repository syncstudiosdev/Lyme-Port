const portfolioConfig = {
  // Used to link directly to the Discord profile.
  discordUserId: "1270007167541575854",
  discordProfileEndpoint: "/.netlify/functions/discord-profile",
  lanyardEndpoint: "https://api.lanyard.rest/v1/users",
  visitorCounterEndpoint: "/.netlify/functions/visitor-count",
  profileQuote: "I help game teams plan, communicate and ship, while building communities players want to return to.",
  heroRoles: ["Game Producer", "Community Manager", "Project Lead"],
  heroSocials: {
    youtube: "https://www.youtube.com/@voguesfinest",
    tiktok: "https://www.tiktok.com/@voguesfinestfr",
  },
  about: {
    description: "I’m a producer and community manager with experience across Roblox & E - Sports. I’ve helped studios organize teams, build clear workflows and guide projects from early planning to live operation. Players feel heard, moderators feel supported, and developers get clear feedback they can ship.",
    timeZone: "UTC",
    //servers: [
    //{
    //name: "Vogue",
    //description: "Vogue is an exclusive networking community for established creators in their field.",
    //icon: "images/your-server-icon.png",
    //link: "https://discord.gg/fDFzzerJVA",
    //linkLabel: "Join server",
    //},
    //],
    music: {
      title: "Love Me Not",
      artist: "Ravyn Lenae",
      artwork: "lovemenot.jpg",
      source: "LoveMeNot.mp3",
    },
  },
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
      hidden: false,
      role: "Manager",
      status: "Active",
      banner: "oathboundbanner.png",
      pfp: "oathboundpfp.png",
      peakCcu: "30",
      totalVisits: "2.5k+",
      link: "https://www.roblox.com/games/110805664460831/Oathbound",
      discordLink: "https://discord.gg/u4BpEerU6H"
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
      displayGroup: "other",
      title: "Masked.bio",
      hidden: true,
      role: "Operations Director",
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
      peakCcu: "1k+",
      totalVisits: "130k+",
      link: "https://www.roblox.com/games/106614865155167/Dimension-Piece",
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
      featuredOrder: 7,
      title: "Pixel Interactive",
      role: "Executive",
      status: "Active",
      banner: "pixel interactive.webp",
      pfp: "pixel interactive.webp",
      metrics: [
        { value: "22k+", label: "Peak CCU" },
        { value: "174M+", label: "Visits" },
        { value: "3k+", label: "Monthly plays" },
      ],
      link: "https://pixel-interactive.netlify.app/",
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
const workProjectGrid = document.querySelector("#work-project-grid");
const projectGroups = document.querySelector("#project-groups");
const allWorkView = document.querySelector("#all-work-view");
const featuredProjectsActions = document.querySelector(".featured-projects-actions");
const viewAllWorkButton = document.querySelector("#view-all-work");
const backToFeaturedButton = document.querySelector("#back-to-featured");
const workSection = document.querySelector("#work");
const workHeading = document.querySelector("#work-heading");
const workIntro = document.querySelector("#work-intro");
const emptyWork = document.querySelector("#empty-work");
const isWorkPage = document.body.dataset.page === "work";
let showingAllWork = isWorkPage;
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

function configureProjectCarousel(grid) {
  const controls = document.querySelector("#project-carousel-controls");
  const tabList = document.querySelector("#project-carousel-tabs");
  const previous = document.querySelector("#project-carousel-previous");
  const next = document.querySelector("#project-carousel-next");
  if (!grid || !controls || !tabList || !previous || !next) return;

  const cards = [...grid.children];
  const pageSize = 4;
  const pageCount = Math.ceil(cards.length / pageSize);
  tabList.replaceChildren();
  controls.hidden = pageCount <= 1;

  if (pageCount <= 1) {
    cards.forEach((card) => { card.hidden = false; });
    grid.removeAttribute("role");
    grid.removeAttribute("aria-labelledby");
    return;
  }

  grid.setAttribute("role", "tabpanel");
  const tabs = [];
  let animationTimer;
  for (let page = 0; page < pageCount; page += 1) {
    const tab = document.createElement("button");
    tab.className = "project-carousel-tab";
    tab.id = `project-carousel-tab-${page + 1}`;
    tab.type = "button";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-label", `Show project page ${page + 1}`);
    tab.setAttribute("aria-controls", "work-project-grid");
    tab.addEventListener("click", () => showPage(page, false, page >= activePage ? "next" : "previous"));
    tabList.append(tab);
    tabs.push(tab);
  }

  let activePage = 0;
  const showPage = (page, focusTab = false, direction = page >= activePage ? "next" : "previous") => {
    activePage = (page + pageCount) % pageCount;
    grid.dataset.direction = direction;
    grid.classList.remove("is-changing");
    void grid.offsetWidth;
    grid.classList.add("is-changing");
    window.clearTimeout(animationTimer);
    animationTimer = window.setTimeout(() => grid.classList.remove("is-changing"), 450);
    cards.forEach((card, index) => {
      card.hidden = Math.floor(index / pageSize) !== activePage;
    });
    tabs.forEach((tab, index) => {
      const isActive = index === activePage;
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
    grid.setAttribute("aria-labelledby", tabs[activePage].id);
    if (focusTab) tabs[activePage].focus();
    observeReveals(grid);
  };

  previous.onclick = () => showPage(activePage - 1, false, "previous");
  next.onclick = () => showPage(activePage + 1, false, "next");
  tabList.onkeydown = (event) => {
    const currentTab = event.target.closest('[role="tab"]');
    if (!currentTab) return;
    const currentIndex = tabs.indexOf(currentTab);
    let targetIndex;
    if (event.key === "ArrowRight") targetIndex = currentIndex + 1;
    else if (event.key === "ArrowLeft") targetIndex = currentIndex - 1;
    else if (event.key === "Home") targetIndex = 0;
    else if (event.key === "End") targetIndex = pageCount - 1;
    else return;
    event.preventDefault();
    showPage(targetIndex, true, targetIndex >= activePage ? "next" : "previous");
  };
  showPage(0);
}

function updatePortfolio() {
  [gameProjectGrid, studioProjectGrid, otherProjectGrid, workProjectGrid]
    .forEach((grid) => { if (grid) grid.replaceChildren(); });
  const validProjects = randomizedProjects.filter((project) =>
    Object.prototype.hasOwnProperty.call(projectCategories, project.category)
      || (!project.category && project.displayGroup === "studio"));
  const projects = showingAllWork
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
    if (showingAllWork) card.classList.add("project-card--work");
    const isStudio = project.displayGroup === "studio";
    const isOther = project.displayGroup === "other";
    const hasProfileIdentity = isStudio || isOther;
    const isVideoShowcase = project.videoShowcase === true;
    if (isVideoShowcase) card.classList.add("project-card--video-showcase");
    card.querySelector(".project-title").textContent = project.title || "Untitled project";
    const statusLabel = card.querySelector(".project-status");
    const projectStatus = typeof project.status === "string" ? project.status.trim().toLowerCase() : "";
    if (statusLabel && (projectStatus === "active" || projectStatus === "retired")) {
      statusLabel.textContent = projectStatus === "active" ? "Active" : "Retired";
      statusLabel.classList.add(`project-status--${projectStatus}`);
      statusLabel.hidden = false;
    }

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
      if (!hasMetricValue && showingAllWork) continue;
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
    cardDetails.hidden = !showingAllWork && metrics.children.length === 0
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
    const projectGrid = showingAllWork
      ? workProjectGrid
      : isStudio ? studioProjectGrid : isOther ? otherProjectGrid : gameProjectGrid;
    if (projectGrid) projectGrid.append(card);
  }

  emptyWork.hidden = projects.length > 0;
  if (showingAllWork) {
    configureProjectCarousel(workProjectGrid);
    return;
  }

  gameProjectGroup.hidden = !projects.some((project) => project.displayGroup === "game");
  studioProjectGroup.hidden = !projects.some((project) => project.displayGroup === "studio");
  otherProjectGroup.hidden = !projects.some((project) => project.displayGroup === "other");
  observeReveals(projectGroups);
}

function setHomeWorkView(showAll) {
  if (isWorkPage || !projectGroups || !allWorkView || !featuredProjectsActions
    || !workHeading || !workIntro || !workSection) return;

  showingAllWork = showAll;
  projectGroups.hidden = showAll;
  allWorkView.hidden = !showAll;
  featuredProjectsActions.hidden = showAll;
  workHeading.textContent = showAll ? "More Games" : "Projects Worked On";
  workIntro.textContent = showAll
    ? "More projects and collaborations."
    : "A selection of the games and studios I've worked with.";

  updatePortfolio();
  const visibleView = showAll ? allWorkView : projectGroups;
  visibleView.classList.remove("work-view-entering");
  void visibleView.offsetWidth;
  visibleView.classList.add("work-view-entering");
  workHeading.focus({ preventScroll: true });
  workSection.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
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
  const heroProfileLink = document.querySelector("#hero-discord-profile");
  if (heroProfileLink) {
    safeExternalLink(heroProfileLink, profileUrl);
  }
  const label = document.querySelector("#contact-discord-label");
  if (label) label.textContent = "Open Discord profile";
  const note = document.querySelector("#contact-discord-note");
  if (note) note.textContent = "Send a message through my Discord profile.";
}

function configureHeroSocialLinks() {
  const userId = portfolioConfig.discordUserId.trim();
  const links = [
    ["#hero-discord-link", /^\d{17,20}$/.test(userId) ? `https://discord.com/users/${encodeURIComponent(userId)}` : ""],
    ["#hero-youtube-link", portfolioConfig.heroSocials.youtube],
    ["#hero-tiktok-link", portfolioConfig.heroSocials.tiktok],
  ];

  for (const [selector, url] of links) {
    const link = document.querySelector(selector);
    if (!link) continue;
    link.hidden = true;
    safeExternalLink(link, typeof url === "string" ? url.trim() : "");
  }
}

function initializeHeroTypewriter() {
  const heading = document.querySelector("#hero-role-heading");
  const text = document.querySelector("#hero-typewriter");
  const configuredRoles = portfolioConfig.heroRoles;
  const roles = Array.isArray(configuredRoles)
    ? configuredRoles.filter((role) => typeof role === "string" && role.trim()).map((role) => role.trim())
    : [];
  if (!heading || !text || !roles.length) return;

  heading.setAttribute("aria-label", roles.join(", "));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) {
    text.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;
  const tick = () => {
    const role = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    text.textContent = role.slice(0, characterIndex);

    let delay = deleting ? 45 : 95;
    if (!deleting && characterIndex === role.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }
    window.setTimeout(tick, delay);
  };
  window.setTimeout(tick, 250);
}

function configureAboutSection() {
  const section = document.querySelector(".about-section");
  if (!section) return;

  const description = section.querySelector("#about-description");
  if (description) description.textContent = portfolioConfig.about.description;
  configureTimezone(portfolioConfig.about.timeZone);
  configureServerCards(portfolioConfig.about.servers);
  configureMusicPlayer(portfolioConfig.about.music);
}

function createVisitorId() {
  if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
    throw new Error("Secure random IDs are not available in this browser");
  }

  if (typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

async function configureVisitorCounter() {
  const counter = document.querySelector("#visitor-counter");
  const countElement = counter?.querySelector("[data-visitor-count]");
  if (!counter || !countElement) return;

  let visitorId;
  try {
    const storageKey = "lyme-visitor-id-v1";
    visitorId = localStorage.getItem(storageKey);
    if (!/^[\da-f]{8}-([\da-f]{4}-){3}[\da-f]{12}$/i.test(visitorId || "")) {
      visitorId = createVisitorId();
      localStorage.setItem(storageKey, visitorId);
    }
  } catch (error) {
    countElement.textContent = "Views unavailable";
    counter.dataset.error = "true";
    console.error("Visitor counter failed:", error);
    return;
  }

  let requestPending = false;
  let reportedError = "";
  const updateCount = async () => {
    if (requestPending) return;
    requestPending = true;

    try {
      const response = await fetch(portfolioConfig.visitorCounterEndpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        credentials: "omit",
        cache: "no-store",
        body: JSON.stringify({ visitorId }),
      });
      let result;
      try {
        result = await response.json();
      } catch (error) {
        throw new Error("The visitor counter returned invalid JSON", { cause: error });
      }
      if (!result || typeof result !== "object" || Array.isArray(result)) {
        throw new Error("The visitor counter returned an invalid response");
      }
      if (!response.ok) {
        throw new Error(result.error || `Visitor counter request failed: ${response.status}`);
      }
      if (!Number.isSafeInteger(result.count) || result.count < 0) {
        throw new Error("The visitor counter returned an invalid count");
      }

      countElement.textContent = `${new Intl.NumberFormat().format(result.count)} views`;
      delete counter.dataset.error;
      reportedError = "";
    } catch (error) {
      countElement.textContent = "Views unavailable";
      counter.dataset.error = "true";
      const message = error instanceof Error ? error.message : String(error);
      if (message !== reportedError) console.error("Visitor counter failed:", error);
      reportedError = message;
    } finally {
      requestPending = false;
    }
  };

  await updateCount();
  window.setInterval(() => {
    if (document.visibilityState === "visible") void updateCount();
  }, 60_000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void updateCount();
  });
}

function configureTimezone(timeZone) {
  const timeElement = document.querySelector("#timezone-time");
  const dateElement = document.querySelector("#timezone-date");
  const labelElement = document.querySelector("#timezone-label");
  const hourHand = document.querySelector("#timezone-hour-hand");
  const minuteHand = document.querySelector("#timezone-minute-hand");
  const secondHand = document.querySelector("#timezone-second-hand");
  if (!timeElement || !dateElement || !labelElement) return;

  labelElement.textContent = timeZone;
  let timeFormatter;
  let dateFormatter;
  try {
    timeFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    dateFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch (error) {
    console.error(`Invalid timezone configured in portfolioConfig.about.timeZone: ${timeZone}`, error);
    timeElement.textContent = "Invalid timezone";
    dateElement.textContent = "Check the timezone in portfolio.js.";
    return;
  }

  const updateClock = () => {
    const now = new Date();
    const parts = Object.fromEntries(timeFormatter.formatToParts(now).map(({ type, value }) => [type, value]));
    const hours = Number(parts.hour);
    const minutes = Number(parts.minute);
    const seconds = Number(parts.second);
    timeElement.textContent = `${parts.hour}:${parts.minute}:${parts.second}`;
    timeElement.dateTime = now.toISOString();
    dateElement.textContent = dateFormatter.format(now);
    if (hourHand) hourHand.style.transform = `translateX(-50%) rotate(${((hours % 12) + minutes / 60) * 30}deg)`;
    if (minuteHand) minuteHand.style.transform = `translateX(-50%) rotate(${(minutes + seconds / 60) * 6}deg)`;
    if (secondHand) secondHand.style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;
  };

  updateClock();
  window.setInterval(updateClock, 1000);
}

function configureServerCards(servers) {
  const grid = document.querySelector("#about-server-grid");
  const panel = document.querySelector(".servers-panel");
  const dashboard = document.querySelector(".about-dashboard");
  if (!grid || !panel || !dashboard) return;
  grid.replaceChildren();

  if (!Array.isArray(servers)) {
    console.error("portfolioConfig.about.servers must be an array");
    panel.hidden = true;
    dashboard.classList.add("about-dashboard--without-servers");
    return;
  }

  let renderedCount = 0;
  for (const server of servers) {
    if (!server || typeof server.name !== "string" || !server.name.trim()) {
      console.error("Each server in portfolioConfig.about.servers needs a name");
      continue;
    }

    const card = document.createElement("article");
    card.className = "server-card";
    if (typeof server.banner === "string" && server.banner.trim()) {
      const banner = document.createElement("img");
      banner.className = "server-banner";
      banner.alt = "";
      banner.setAttribute("aria-hidden", "true");
      banner.loading = "lazy";
      banner.addEventListener("error", () => {
        console.error(`Unable to load banner for server: ${server.name}`);
        banner.hidden = true;
      }, { once: true });
      banner.src = server.banner.trim();
      card.append(banner);
    }

    const icon = document.createElement("span");
    icon.className = "server-icon-fallback";
    icon.textContent = server.name.trim().slice(0, 2).toUpperCase();
    if (typeof server.icon === "string" && server.icon.trim()) {
      const image = document.createElement("img");
      image.className = "server-icon";
      image.alt = "";
      image.loading = "lazy";
      image.addEventListener("error", () => {
        console.error(`Unable to load icon for server: ${server.name}`);
        image.hidden = true;
        icon.hidden = false;
      }, { once: true });
      image.src = server.icon.trim();
      icon.hidden = true;
      card.append(image);
    }
    card.append(icon);

    const details = document.createElement("div");
    details.className = "server-details";
    const title = document.createElement("h4");
    title.textContent = server.name.trim();
    details.append(title);

    const stats = document.createElement("div");
    stats.className = "server-stats";
    for (const [key, label] of [["online", "online"], ["members", "members"]]) {
      const value = server[key];
      const text = typeof value === "number" && Number.isFinite(value)
        ? value.toLocaleString()
        : typeof value === "string" ? value.trim() : "";
      if (!text) continue;

      const stat = document.createElement("span");
      stat.className = key === "online" ? "server-stat server-stat--online" : "server-stat";
      stat.textContent = `${text} ${label}`;
      stats.append(stat);
    }
    if (stats.childElementCount > 0) details.append(stats);

    if (typeof server.description === "string" && server.description.trim()) {
      const summary = document.createElement("p");
      summary.className = "server-description";
      summary.textContent = server.description.trim();
      details.append(summary);
    }
    card.append(details);

    if (typeof server.link === "string" && server.link.trim()) {
      try {
        const url = new URL(server.link.trim());
        if (url.protocol !== "https:" && url.protocol !== "http:") {
          throw new Error("Server links must use http or https");
        }
        const link = document.createElement("a");
        link.className = "server-link";
        link.href = url.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = typeof server.linkLabel === "string" && server.linkLabel.trim()
          ? server.linkLabel.trim()
          : "Join server";
        link.setAttribute("aria-label", `${link.textContent}: ${server.name.trim()}`);
        card.append(link);
      } catch (error) {
        console.error(`Invalid link for server "${server.name}":`, error);
      }
    }
    if (!card.querySelector(".server-link")) card.classList.add("server-card--without-link");

    grid.append(card);
    renderedCount += 1;
  }

  panel.hidden = renderedCount === 0;
  dashboard.classList.toggle("about-dashboard--without-servers", renderedCount === 0);
}

function configureMusicPlayer(music) {
  const audio = document.querySelector("#about-audio");
  const musicPlayer = document.querySelector(".music-player");
  const spotifyEmbed = document.querySelector("#music-spotify-embed");
  const spotifyLink = document.querySelector("#music-open-spotify");
  const title = document.querySelector("#music-title");
  const artist = document.querySelector("#music-artist");
  const artwork = document.querySelector("#music-artwork");
  const artworkFallback = document.querySelector("#music-artwork-fallback");
  const playButton = document.querySelector("#music-play");
  const playIcon = document.querySelector("#music-play-icon");
  const progress = document.querySelector("#music-progress");
  const volumeToggle = document.querySelector("#music-volume-toggle");
  const volumeSlider = document.querySelector("#music-volume");
  const volumeIcon = document.querySelector("#music-volume-icon");
  const mutedIcon = document.querySelector("#music-muted-icon");
  const currentTime = document.querySelector("#music-current-time");
  const duration = document.querySelector("#music-duration");
  const status = document.querySelector("#music-status");
  if (!audio || !musicPlayer || !spotifyEmbed || !spotifyLink || !title || !artist
    || !artwork || !artworkFallback || !playButton || !playIcon || !progress
    || !volumeToggle || !volumeSlider || !volumeIcon || !mutedIcon
    || !currentTime || !duration || !status) return;

  const track = music || {};
  const source = typeof track.source === "string" ? track.source.trim() : "";
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainder}`;
  };
  title.textContent = typeof track.title === "string" && track.title.trim() ? track.title.trim() : "No track selected";
  artist.textContent = typeof track.artist === "string" && track.artist.trim()
    ? track.artist.trim()
    : "Add a licensed track in portfolio.js";

  let sourceUrl;
  let spotifyTrackUri = "";
  if (source) {
    try {
      sourceUrl = new URL(source, window.location.href);
      if (!["https:", "http:", "file:"].includes(sourceUrl.protocol)) {
        throw new Error("Music source must use http, https, or file");
      }

      if (sourceUrl.hostname === "open.spotify.com") {
        const match = sourceUrl.pathname.match(/^\/track\/([A-Za-z0-9]+)\/?$/);
        if (sourceUrl.protocol !== "https:" || !match) {
          throw new Error("Spotify source must be an HTTPS track URL");
        }
        spotifyTrackUri = `spotify:track:${match[1]}`;
      }
    } catch (error) {
      console.error("Invalid music source configured in portfolioConfig.about.music.source:", error);
      status.textContent = "Check the music source in portfolio.js.";
      return;
    }
  }

  if (!spotifyTrackUri && typeof track.artwork === "string" && track.artwork.trim()) {
    artwork.addEventListener("load", () => {
      artwork.hidden = false;
      artworkFallback.hidden = true;
    }, { once: true });
    artwork.addEventListener("error", () => {
      console.error("Unable to load the configured music artwork");
      artwork.hidden = true;
      artworkFallback.hidden = false;
    }, { once: true });
    artwork.src = track.artwork.trim();
  }

  if (!source) return;

  if (spotifyTrackUri) {
    musicPlayer.classList.add("music-player--spotify");
    spotifyEmbed.hidden = false;
    spotifyLink.href = sourceUrl.href;
    progress.disabled = true;
    status.textContent = "Loading Spotify player. Autoplay may be blocked by your browser.";

    window.onSpotifyIframeApiReady = (iframeApi) => {
      try {
        iframeApi.createController(
          spotifyEmbed,
          { uri: spotifyTrackUri, width: "100%", height: "80" },
          (controller) => {
            let durationMilliseconds = 0;
            let receivedPlaybackUpdate = false;
            const setStatus = (message) => {
              if (status.textContent !== message) status.textContent = message;
            };

            controller.addListener("ready", () => {
              setStatus("Starting Spotify. If autoplay is blocked, press play in the player.");
              try {
                controller.play();
              } catch (error) {
                console.warn("Spotify autoplay is unavailable:", error);
                setStatus("Press play in Spotify to start. Playback continues as you scroll.");
              }
              window.setTimeout(() => {
                if (!receivedPlaybackUpdate) {
                  setStatus("Press play in Spotify if autoplay is blocked. Playback continues as you scroll.");
                }
              }, 3000);
            });

            controller.addListener("playback_update", (event) => {
              receivedPlaybackUpdate = true;
              const positionMilliseconds = Number(event.data.position);
              durationMilliseconds = Number(event.data.duration);
              const validDuration = Number.isFinite(durationMilliseconds) && durationMilliseconds > 0;
              const validPosition = Number.isFinite(positionMilliseconds) && positionMilliseconds >= 0;

              currentTime.textContent = formatTime(validPosition ? positionMilliseconds / 1000 : 0);
              duration.textContent = formatTime(validDuration ? durationMilliseconds / 1000 : 0);
              progress.value = validDuration && validPosition
                ? String(Math.min(100, (positionMilliseconds / durationMilliseconds) * 100))
                : "0";
              progress.disabled = !validDuration;

              if (event.data.isBuffering) {
                setStatus("Buffering Spotify track…");
              } else if (event.data.isPaused) {
                setStatus("Press play in Spotify to start. Playback continues as you scroll.");
              } else {
                setStatus("Playing on Spotify. Music continues as you scroll.");
              }
            });

            progress.addEventListener("input", () => {
              if (durationMilliseconds > 0) {
                currentTime.textContent = formatTime(
                  (Number(progress.value) / 100) * durationMilliseconds / 1000
                );
              }
            });
            progress.addEventListener("change", () => {
              if (durationMilliseconds > 0) {
                controller.seek(Math.round((Number(progress.value) / 100) * durationMilliseconds / 1000));
              }
            });
          }
        );
      } catch (error) {
        console.error("Unable to create the Spotify player:", error);
        status.textContent = "Unable to load Spotify. Open the track directly instead.";
        spotifyLink.hidden = false;
      }
    };

    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.addEventListener("error", () => {
      console.error("Unable to load the Spotify Embed iFrame API");
      status.textContent = "Unable to load Spotify. Open the track directly instead.";
      spotifyLink.hidden = false;
    }, { once: true });
    document.head.append(script);
    return;
  }

  audio.src = sourceUrl.href;
  audio.autoplay = true;
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.5;
  audio.muted = false;
  playButton.disabled = false;
  progress.disabled = true;
  status.textContent = "Starting track. If autoplay is blocked, press play.";
  const updateProgress = () => {
    const hasDuration = Number.isFinite(audio.duration) && audio.duration > 0;
    currentTime.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(audio.duration);
    progress.value = hasDuration
      ? String((audio.currentTime / audio.duration) * 100)
      : "0";
    progress.disabled = !hasDuration;
  };
  const updatePlaybackButton = () => {
    const isPlaying = !audio.paused;
    playButton.setAttribute("aria-pressed", String(isPlaying));
    playButton.setAttribute("aria-label", isPlaying ? "Pause track" : "Play track");
    const playSvg = playIcon.querySelector("#music-play-svg");
    const pauseSvg = playIcon.querySelector("#music-pause-svg");
    if (playSvg && pauseSvg) {
      playSvg.hidden = isPlaying;
      pauseSvg.hidden = !isPlaying;
    }
  };
  let lastAudibleVolume = 0.5;
  const updateVolumeControl = () => {
    const isMuted = audio.muted || audio.volume === 0;
    volumeSlider.value = isMuted ? "0" : String(audio.volume);
    volumeToggle.setAttribute("aria-label", isMuted ? "Unmute audio" : "Mute audio");
    volumeToggle.setAttribute("aria-pressed", String(isMuted));
    volumeIcon.hidden = isMuted;
    mutedIcon.hidden = !isMuted;
  };

  audio.addEventListener("loadedmetadata", updateProgress);
  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("volumechange", updateVolumeControl);
  audio.addEventListener("play", () => {
    updatePlaybackButton();
    status.textContent = "Playing track. Music continues as you scroll.";
  });
  audio.addEventListener("pause", () => {
    updatePlaybackButton();
    if (!audio.ended) status.textContent = "Paused. Press play to resume.";
  });
  audio.addEventListener("error", () => {
    console.error("Unable to load the configured music track", audio.error);
    status.textContent = "Could not load this track. Check the source in portfolio.js.";
    playButton.disabled = true;
    progress.disabled = true;
  });
  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    }
  });
  volumeSlider.addEventListener("input", () => {
    const volume = Number(volumeSlider.value);
    audio.volume = volume;
    audio.muted = volume === 0;
    if (volume > 0) lastAudibleVolume = volume;
    updateVolumeControl();
  });
  volumeToggle.addEventListener("click", () => {
    if (audio.muted || audio.volume === 0) {
      audio.volume = lastAudibleVolume;
      audio.muted = false;
    } else {
      lastAudibleVolume = audio.volume;
      audio.muted = true;
    }
    updateVolumeControl();
  });
  updateVolumeControl();
  playButton.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch((error) => {
        console.error("Unable to play the configured music track:", error);
        status.textContent = "Playback failed. Check the track source in portfolio.js.";
      });
    } else {
      audio.pause();
    }
  });
  const startMutedAutoplay = async () => {
    audio.muted = true;
    updateVolumeControl();
    try {
      await audio.play();
      status.textContent = "Autoplay started muted because the browser blocks audio. Use the volume control to turn sound on.";
    } catch (retryError) {
      if (retryError.name === "NotAllowedError") {
        status.textContent = "Press play to start. Your browser blocked autoplay.";
        return;
      }
      console.error("Unable to start muted autoplay:", retryError);
      status.textContent = "Playback failed. Check the track source in portfolio.js.";
    }
  };
  audio.play().catch((error) => {
    if (error.name === "NotAllowedError") {
      void startMutedAutoplay();
      return;
    }
    console.error("Unable to autoplay the configured music track:", error);
    status.textContent = "Playback failed. Check the track source in portfolio.js.";
  });
}

function loadProfileAvatar(avatarUrl) {
  const navName = document.querySelector("#nav-discord-name");
  const contactName = document.querySelector("#contact-discord-name");
  const heroName = document.querySelector("#hero-discord-name");
  const displayName = heroName ? heroName.textContent : contactName ? contactName.textContent : navName ? navName.textContent : "Discord profile";
  const navAvatar = document.querySelector("#nav-avatar");
  const navFallback = document.querySelector("#nav-avatar-fallback");
  const contactAvatar = document.querySelector("#contact-avatar");
  const contactFallback = document.querySelector("#contact-avatar-fallback");
  const heroAvatar = document.querySelector("#hero-discord-avatar");
  const heroFallback = document.querySelector("#hero-discord-avatar-fallback");
  const avatarLoads = [];
  if (navAvatar && navFallback) avatarLoads.push(setAvatar(navAvatar, navFallback, avatarUrl, displayName));
  if (contactAvatar && contactFallback) {
    avatarLoads.push(setAvatar(contactAvatar, contactFallback, avatarUrl, displayName));
  }
  if (heroAvatar && heroFallback) {
    avatarLoads.push(setAvatar(heroAvatar, heroFallback, avatarUrl, displayName));
  }

  return Promise.all(avatarLoads);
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
  root.style.setProperty("--accent", "#dfe2e8");
  root.style.setProperty("--accent-rgb", "223, 226, 232");
  root.style.setProperty("--accent-secondary", "#aeb4bd");
  root.style.setProperty("--accent-secondary-rgb", "174, 180, 189");
  root.style.setProperty("--page", "#090a0c");
  root.style.setProperty("--panel", "#15171b");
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

function getDiscordPrimaryGuildBadgeUrl(primaryGuild) {
  const guildId = primaryGuild?.identity_guild_id;
  const badge = primaryGuild?.badge;
  if (
    primaryGuild?.identity_enabled !== true
    || typeof guildId !== "string"
    || !/^\d{17,20}$/.test(guildId)
    || typeof badge !== "string"
    || !/^[A-Za-z0-9_]+$/.test(badge)
  ) {
    return "";
  }
  return `https://cdn.discordapp.com/clan-badges/${guildId}/${badge}.png?size=32`;
}

function renderHeroDiscordTag(tag, iconUrl) {
  const tagElement = document.querySelector("#hero-discord-tag");
  const tagLabel = document.querySelector("#hero-discord-tag-label");
  const tagIcon = document.querySelector("#hero-discord-tag-icon");
  if (!tagElement || !tagLabel || !tagIcon) return;

  const equippedTag = typeof tag === "string" ? tag.trim() : "";
  const safeIconUrl = typeof iconUrl === "string"
    && /^https:\/\/cdn\.discordapp\.com\/clan-badges\/\d{17,20}\/[A-Za-z0-9_]+\.png\?size=32$/.test(iconUrl)
    ? iconUrl
    : "";
  tagLabel.textContent = equippedTag;
  tagElement.hidden = !equippedTag;

  if (!equippedTag || !safeIconUrl) {
    tagIcon.hidden = true;
    tagIcon.removeAttribute("src");
    return;
  }

  if (tagIcon.dataset.failedSrc === safeIconUrl) {
    tagIcon.hidden = true;
    return;
  }
  tagIcon.onerror = () => {
    tagIcon.dataset.failedSrc = safeIconUrl;
    tagIcon.hidden = true;
  };
  if (tagIcon.getAttribute("src") !== safeIconUrl) tagIcon.src = safeIconUrl;
  tagIcon.hidden = false;
}

function renderDiscordCustomStatus(element, activity) {
  const statusText = typeof activity?.state === "string" ? activity.state.trim() : "";
  const emoji = activity?.emoji;
  const emojiName = typeof emoji?.name === "string" ? emoji.name.trim() : "";
  const emojiId = typeof emoji?.id === "string" && /^\d{17,20}$/.test(emoji.id)
    ? emoji.id
    : "";
  element.replaceChildren();

  if (emojiId) {
    const extension = emoji.animated === true ? "gif" : "png";
    const image = document.createElement("img");
    image.className = "hero-discord-custom-status-emoji";
    image.alt = emojiName ? `:${emojiName}:` : "";
    image.src = `https://cdn.discordapp.com/emojis/${emojiId}.${extension}?size=32`;
    image.onerror = () => {
      if (emojiName) image.replaceWith(document.createTextNode(`:${emojiName}:`));
      else image.remove();
    };
    element.append(image);
  } else if (emojiName) {
    element.append(document.createTextNode(emojiName));
  }

  if (statusText) {
    if (element.childNodes.length) element.append(document.createTextNode(" "));
    element.append(document.createTextNode(statusText));
  }
  element.hidden = element.childNodes.length === 0;
}

function renderLanyardPresence(presence) {
  const statusElement = document.querySelector("#hero-discord-status");
  const statusIndicator = document.querySelector("#hero-discord-status-indicator");
  const customStatusElement = document.querySelector("#hero-discord-custom-status");
  if (!statusElement || !statusIndicator || !customStatusElement) return;

  const statusLabels = {
    online: "Online",
    idle: "Idle",
    dnd: "Do Not Disturb",
    offline: "Offline",
  };
  const status = presence.discord_status;
  statusIndicator.dataset.status = status;
  statusElement.textContent = statusLabels[status];
  statusIndicator.setAttribute("aria-label", `Discord status: ${statusLabels[status]}`);

  const customActivity = Array.isArray(presence.activities)
    ? presence.activities.find((activity) => activity && activity.type === 4)
    : null;
  renderDiscordCustomStatus(customStatusElement, customActivity);

  const discordUser = presence.discord_user;
  if (discordUser && Object.prototype.hasOwnProperty.call(discordUser, "primary_guild")) {
    const primaryGuild = discordUser.primary_guild;
    const equippedTag = primaryGuild?.identity_enabled === true
      && typeof primaryGuild.tag === "string"
      ? primaryGuild.tag.trim()
      : "";
    renderHeroDiscordTag(equippedTag, getDiscordPrimaryGuildBadgeUrl(primaryGuild));
  }
}

async function configureLanyardPresence(userId) {
  const statusElement = document.querySelector("#hero-discord-status");
  const statusIndicator = document.querySelector("#hero-discord-status-indicator");
  const customStatusElement = document.querySelector("#hero-discord-custom-status");
  if (!statusElement || !statusIndicator || !customStatusElement) return;

  let requestPending = false;
  let reportedError = "";
  const updatePresence = async () => {
    if (requestPending) return;
    requestPending = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(`${portfolioConfig.lanyardEndpoint}/${encodeURIComponent(userId)}`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`Lanyard request failed: ${response.status}`);
      const result = await response.json();
      if (!result || result.success !== true || !result.data
        || !["online", "idle", "dnd", "offline"].includes(result.data.discord_status)) {
        throw new Error("Lanyard returned an invalid presence response");
      }

      renderLanyardPresence(result.data);
      reportedError = "";
    } catch (error) {
      statusIndicator.dataset.status = "unavailable";
      statusElement.textContent = "Status unavailable";
      statusIndicator.setAttribute("aria-label", "Discord status unavailable");
      customStatusElement.textContent = "";
      customStatusElement.hidden = true;
      const message = error instanceof Error ? error.message : String(error);
      if (message !== reportedError) console.warn("Unable to load Lanyard presence:", error);
      reportedError = message;
    } finally {
      window.clearTimeout(timeoutId);
      requestPending = false;
    }
  };

  await updatePresence();
  window.setInterval(() => {
    if (document.visibilityState === "visible") void updatePresence();
  }, 30000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void updatePresence();
  });
}

async function loadDiscordProfile() {
  const userId = portfolioConfig.discordUserId.trim();
  if (!/^\d{17,20}$/.test(userId)) {
    await loadProfileAvatar();
    return;
  }

  void configureLanyardPresence(userId);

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
      for (const name of document.querySelectorAll("#nav-discord-name, #contact-discord-name, #hero-discord-name")) {
        name.textContent = profile.displayName || profile.username;
      }
    }

    const equippedTag = typeof profile.tag === "string" ? profile.tag.trim() : "";
    renderHeroDiscordTag(equippedTag, profile.tagIconUrl);

    await loadProfileAvatar(profile.avatarUrl);
  } catch (error) {
    console.warn(error);
    await loadProfileAvatar();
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
  const sectionNavLinks = [...document.querySelectorAll(".section-nav a")];
  if (!sections.length) return;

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

    for (const link of sectionNavLinks) {
      if (link.hash === `#${activeSection.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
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
const profileBio = document.querySelector(".profile-bio");
if (profileBio) profileBio.textContent = `“${portfolioConfig.profileQuote}”`;
if (viewAllWorkButton) {
  viewAllWorkButton.addEventListener("click", () => setHomeWorkView(true));
}
if (backToFeaturedButton) {
  backToFeaturedButton.addEventListener("click", () => setHomeWorkView(false));
}
configureAboutSection();
configureVisitorCounter();
initializeHeroTypewriter();
configureHeroSocialLinks();
updatePortfolio();
observeReveals();
animateHeroStats();
trackActiveNavigation();
enableProfileTilt();
enablePageTransitions();
loadDiscordProfile().catch((error) => {
  console.error("Unable to initialize the Discord profile:", error);
});
configureDiscordLinks();
