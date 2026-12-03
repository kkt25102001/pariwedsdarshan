/* ============================================================================
   PARITA WEDS DARSHAN — INTERACTIVE INVITATION SCRIPT
   ============================================================================ */

(function () {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  /* --------------------------------------------------------------------------
     1. POPULATE CONTENT FROM CONFIG
     -------------------------------------------------------------------------- */
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  }

  function hydrateCoupleAndMeta() {
    document.querySelectorAll(".js-bride-first").forEach((el) => {
      el.textContent = cfg.bride.firstName;
    });
    document.querySelectorAll(".js-groom-first").forEach((el) => {
      el.textContent = cfg.groom.firstName;
    });

    setText("curtainInvocation", cfg.invocation);
    setText("heroInvocation", cfg.invocation);
    setText("heroSubtitle", cfg.subtitleTop);
    setText("heroQuote", cfg.welcomeQuote);
    setText("heroDisplayDate", cfg.displayDate);
    setText("heroDisplayCity", cfg.displayCity);

    setText("familyInviteNote", cfg.hosts.invitationNote);
    setText("brideFullName", cfg.bride.fullName);
    setText("brideParents", cfg.bride.parents);
    setText("brideBio", cfg.bride.bio);
    setText("groomFullName", cfg.groom.fullName);
    setText("groomParents", cfg.groom.parents);
    setText("groomBio", cfg.groom.bio);
    setText("brideFamilyName", cfg.hosts.brideFamily);
    setText("groomFamilyName", cfg.hosts.groomFamily);

    setText("venueName", cfg.venue.name);
    setText("venueAddress", `${cfg.venue.addressLine1}, ${cfg.venue.addressLine2}`);
    setText("venueNote", cfg.venue.directionsNote);
    setText("footerHashtag", cfg.hashtag);

    const mapLink = document.getElementById("venueMapLink");
    if (mapLink) mapLink.href = cfg.venue.googleMapsUrl;

    const mapIframe = document.getElementById("venueIframe");
    if (mapIframe) mapIframe.src = cfg.venue.embedMapUrl;

    renderPortrait("bridePortrait", cfg.bride.photo, cfg.bride.fullName);
    renderPortrait("groomPortrait", cfg.groom.photo, cfg.groom.fullName);
  }

  function renderPortrait(containerId, photoUrl, altText) {
    const el = document.getElementById(containerId);
    if (!el || !photoUrl) return;

    const img = document.createElement("img");
    img.src = photoUrl;
    img.alt = altText;
    img.loading = "eager";
    el.innerHTML = "";
    el.appendChild(img);
  }

  function renderStory() {
    const timeline = document.getElementById("storyTimeline");
    if (!timeline) return;

    timeline.innerHTML = cfg.story
      .map(
        (item) => `
        <article class="timeline-item reveal">
          <span class="timeline-date">${escapeHtml(item.date)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderEvents() {
    const grid = document.getElementById("eventsGrid");
    if (!grid) return;

    grid.innerHTML = cfg.events
      .map(
        (ev, idx) => `
        <article class="event-card theme-${escapeHtml(ev.themeColor)} reveal">
          ${
            ev.image
              ? `<div class="event-media">
                   <img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.name)} celebration" loading="lazy" />
                   <span class="event-tag-overlay">${escapeHtml(ev.tag)}</span>
                 </div>`
              : ""
          }
          <div class="event-body">
            <h3 class="event-title">${escapeHtml(ev.name)}</h3>
            <ul class="event-meta">
              <li>📅 ${escapeHtml(ev.date)}</li>
              <li>⏰ ${escapeHtml(ev.time)}</li>
              <li>🏛️ ${escapeHtml(ev.venue)}</li>
            </ul>
            <span class="event-dress">✨ Dress Code: ${escapeHtml(ev.dressCode)}</span>
            <p class="event-desc">${escapeHtml(ev.description)}</p>
            <div class="event-footer">
              <a
                class="event-btn"
                href="https://maps.google.com/?q=${encodeURIComponent(ev.mapQuery || ev.venue)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions ↗
              </a>
              <button class="event-btn js-event-cal" type="button" data-idx="${idx}">
                + Calendar
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    grid.querySelectorAll(".js-event-cal").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = cfg.events[Number(btn.dataset.idx)];
        if (ev) {
          downloadICS({
            title: `${ev.name} — ${cfg.bride.firstName} & ${cfg.groom.firstName}`,
            description: `${ev.description} | Dress Code: ${ev.dressCode}`,
            location: ev.venue,
            startDate: new Date(cfg.weddingDateISO)
          });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. ROYAL ENTRY CURTAIN & PETALS
     -------------------------------------------------------------------------- */
  function setupCurtainAndPetals() {
    const overlay = document.getElementById("curtainOverlay");
    const openBtn = document.getElementById("openInviteBtn");
    document.body.classList.add("curtain-locked");

    if (openBtn && overlay) {
      openBtn.addEventListener("click", () => {
        overlay.classList.add("is-opening");
        document.body.classList.remove("curtain-locked");
        startMusic();
        burstPetals(22);

        setTimeout(() => {
          overlay.classList.add("is-hidden");
        }, 1050);
      });
    }

    setInterval(() => {
      if (!overlay || overlay.classList.contains("is-hidden")) {
        spawnPetal();
      }
    }, 1100);
  }

  function spawnPetal() {
    const container = document.getElementById("petalsContainer");
    if (!container) return;

    const colors = ["#e11d48", "#f59e0b", "#fb7185", "#facc15"];
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.background = colors[Math.floor(Math.random() * colors.length)];
    petal.style.animationDuration = `${6 + Math.random() * 5}s`;
    petal.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
    container.appendChild(petal);

    setTimeout(() => petal.remove(), 11500);
  }

  function burstPetals(count) {
    for (let i = 0; i < count; i++) {
      setTimeout(spawnPetal, i * 70);
    }
  }

  /* --------------------------------------------------------------------------
     3. SOOTHING WEDDING AUDIO (MP3 OR BUILT-IN PENTATONIC CHIME SYNTH)
     -------------------------------------------------------------------------- */
  let isPlaying = false;
  let audioEl = null;
  let audioCtx = null;
  let synthTimer = null;

  function startMusic() {
    const btn = document.getElementById("musicToggle");
    if (isPlaying) return;

    if (cfg.audio && cfg.audio.mp3Url) {
      if (!audioEl) {
        audioEl = new Audio(cfg.audio.mp3Url);
        audioEl.loop = true;
      }
      audioEl.play().catch(() => {});
    } else {
      startGentleChimeLoop();
    }

    isPlaying = true;
    if (btn) btn.classList.add("is-playing");
  }

  function stopMusic() {
    const btn = document.getElementById("musicToggle");
    if (audioEl) audioEl.pause();
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    isPlaying = false;
    if (btn) btn.classList.remove("is-playing");
  }

  function startGentleChimeLoop() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
    let step = 0;

    const playNote = (freq) => {
      if (!audioCtx || !isPlaying) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + 1.4);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.45);
    };

    setTimeout(() => playNote(notes[0]), 60);
    synthTimer = setInterval(() => {
      step = (step + 1) % notes.length;
      playNote(notes[step]);
    }, 950);
  }

  function setupMusicToggle() {
    const btn = document.getElementById("musicToggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (isPlaying) stopMusic();
      else startMusic();
    });
  }

  /* --------------------------------------------------------------------------
     4. LIVE COUNTDOWN TIMER
     -------------------------------------------------------------------------- */
  function startCountdown() {
    const target = new Date(cfg.weddingDateISO).getTime();

    function update() {
      const now = Date.now();
      const diff = Math.max(0, target - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setText("cdDays", String(days).padStart(2, "0"));
      setText("cdHours", String(hours).padStart(2, "0"));
      setText("cdMinutes", String(mins).padStart(2, "0"));
      setText("cdSeconds", String(secs).padStart(2, "0"));
    }

    update();
    setInterval(update, 1000);
  }

  /* --------------------------------------------------------------------------
     5. CALENDAR (.ICS) & WHATSAPP SHARE
     -------------------------------------------------------------------------- */
  function downloadICS({ title, description, location, startDate }) {
    const pad = (n) => String(n).padStart(2, "0");
    const toICSDate = (d) =>
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
        d.getUTCHours()
      )}${pad(d.getUTCMinutes())}00Z`;

    const start = isNaN(startDate.getTime()) ? new Date() : startDate;
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ParitaWedsDarshan//WeddingInvite//EN",
      "BEGIN:VEVENT",
      `DTSTART:${toICSDate(start)}`,
      `DTEND:${toICSDate(end)}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "parita-weds-darshan.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function setupShareButton() {
    const shareBtn = document.getElementById("shareInviteBtn");
    if (!shareBtn) return;

    shareBtn.addEventListener("click", () => {
      const shareText = `You are cordially invited to the wedding of *${cfg.bride.firstName} & ${cfg.groom.firstName}* on ${cfg.displayDate} at ${cfg.venue.name}, ${cfg.displayCity}! ${cfg.hashtag}\n${window.location.href}`;
      window.open(
        `https://wa.me/?text=${encodeURIComponent(shareText)}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  /* --------------------------------------------------------------------------
     6. SCROLL REVEAL & ACTIVE NAVIGATION
     -------------------------------------------------------------------------- */
  function setupScrollObservers() {
    const reveals = document.querySelectorAll(".reveal");
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const navLinks = document.querySelectorAll(".nav-pill");
    const sections = document.querySelectorAll("main section[id]");
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* --------------------------------------------------------------------------
     INIT
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateCoupleAndMeta();
    renderStory();
    renderEvents();
    setupCurtainAndPetals();
    setupMusicToggle();
    startCountdown();
    setupShareButton();
    setupScrollObservers();

    const saveDateBtn = document.getElementById("saveDateBtn");
    if (saveDateBtn) {
      saveDateBtn.addEventListener("click", () => {
        downloadICS({
          title: `${cfg.bride.firstName} Weds ${cfg.groom.firstName} — Shubh Vivah`,
          description: cfg.welcomeQuote,
          location: `${cfg.venue.name}, ${cfg.venue.addressLine1}, ${cfg.venue.addressLine2}`,
          startDate: new Date(cfg.weddingDateISO)
        });
      });
    }
  });
})();
