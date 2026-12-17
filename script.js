// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Announce bar dismiss
const announceBar = document.getElementById('announceBar');
const announceClose = document.getElementById('announceClose');
announceClose?.addEventListener('click', () => {
  announceBar?.classList.add('hidden');
});

// Scroll progress, navbar, back-to-top, float CTA
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const floatCta = document.getElementById('floatCta');

function onScroll() {
  const y = window.scrollY;
  navbar?.classList.toggle('scrolled', y > 8);
  backToTop?.classList.toggle('visible', y > 400);
  floatCta?.classList.toggle('visible', y > 500);

  if (scrollProgress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0}%`;
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle?.addEventListener('click', () => {
  const open = navLinks?.classList.toggle('active') ?? false;
  menuToggle.setAttribute('aria-expanded', String(open));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => obs.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

// Stats counter animation
const statEls = document.querySelectorAll('.stat-item strong[data-count]');
let statsAnimated = false;

function animateStats() {
  if (statsAnimated) return;
  statsAnimated = true;
  statEls.forEach((el) => {
    const target = parseInt(el.getAttribute('data-count') || '0', 10);
    const duration = 1400;
    const start = performance.now();
    const isPercent = el.parentElement?.textContent?.includes('%');

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * target);
      el.textContent = isPercent ? String(val) : val.toLocaleString('en-IN');
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = isPercent ? String(target) : target.toLocaleString('en-IN');
    }
    requestAnimationFrame(tick);
  });
}

if ('IntersectionObserver' in window && statEls.length) {
  const statsObs = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        animateStats();
        statsObs.disconnect();
      }
    },
    { threshold: 0.3 }
  );
  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) statsObs.observe(statsBar);
}

// Active nav spy
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-links a:not(.btn)');
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navItems.forEach((a) =>
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`)
        );
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sections.forEach((s) => spy.observe(s));
}

// Focus Universities Switcher
const uniData = {
  amity: {
    badge: 'India · Online',
    place: 'Noida, Uttar Pradesh',
    title: 'Amity University Online',
    summary:
      'Known for wide specialisation variety, structured digital learning resources, and flexible formats suited for both fresh graduates after 12th and working professionals.',
    tracks: 'BBA, BCA, BCom, BA, MBA, MCA',
    bestFor: 'Diverse specialisations & digital flexibility',
    cta: 'Get Counselling for Amity',
    url: 'https://amityonline.com/',
    selectValue: 'Amity University Online',
  },
  dpu: {
    badge: 'India · Online',
    place: 'Pune, Maharashtra',
    title: 'Dr. D. Y. Patil Vidyapeeth, Pune',
    summary:
      'A focused option for students and professionals looking for structured academics, clear curriculum flow, and accessible online degree pathways.',
    tracks: 'BBA, MBA & online degree tracks',
    bestFor: 'Structured management & degree study',
    cta: 'Get Counselling for DPU',
    url: 'https://www.dypatilonline.com/',
    selectValue: 'Dr. D. Y. Patil Vidyapeeth, Pune',
  },
  lsmt: {
    badge: 'Global / UK · International',
    place: 'International Pathway',
    title: 'London School of Management & Technology',
    summary:
      'Designed for learners seeking international exposure, global management and technology perspectives, and flexible study progression.',
    tracks: 'Global management, tech & pathway tracks',
    bestFor: 'International exposure & global career goals',
    cta: 'Get Counselling for LSMT',
    url: 'https://lsmt.org.uk/',
    selectValue: 'London School of Management & Technology',
  },
};

const uniTabs = document.querySelectorAll('.uni-tab[data-uni]');
const uniBadge = document.getElementById('uniBadge');
const uniPlace = document.getElementById('uniPlace');
const uniTitle = document.getElementById('uniTitle');
const uniSummary = document.getElementById('uniSummary');
const uniHighlights = document.getElementById('uniHighlights');
const uniEnquireBtn = document.getElementById('uniEnquireBtn');
const uniOfficialLink = document.getElementById('uniOfficialLink');
const courseSelect = document.getElementById('course');

uniTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.uni;
    const item = key ? uniData[key] : null;
    if (!item) return;

    uniTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (uniBadge) uniBadge.textContent = item.badge;
    if (uniPlace) uniPlace.textContent = item.place;
    if (uniTitle) uniTitle.textContent = item.title;
    if (uniSummary) uniSummary.textContent = item.summary;
    if (uniHighlights) {
      uniHighlights.innerHTML = `
        <div><span>Popular Tracks</span><strong>${item.tracks}</strong></div>
        <div><span>Best For</span><strong>${item.bestFor}</strong></div>
      `;
    }
    if (uniEnquireBtn) {
      uniEnquireBtn.textContent = item.cta;
      uniEnquireBtn.onclick = () => {
        if (courseSelect) courseSelect.value = item.selectValue;
      };
    }
    if (uniOfficialLink) uniOfficialLink.href = item.url;
  });
});

// Study Stage Switcher
const stageData = {
  ug: {
    tag: 'Undergraduate · After 12th',
    title: 'UG Courses',
    desc: 'Build foundational business, commerce, arts, or computing skills with flexible online bachelor’s programmes designed for modern careers.',
    chips: ['BBA', 'BCA', 'BA', 'BCom'],
    checks: [
      '10+2 eligibility & subject requirements',
      'Total fee, semester plan & monthly EMI',
      'Specialisation relevance to your target role',
    ],
  },
  pg: {
    tag: 'Postgraduate · Career Growth',
    title: 'PG Courses',
    desc: 'Develop management, analytics, or technology depth while balancing work commitments and long-term career goals.',
    chips: ['MBA', 'MCA', 'MA', 'MCom'],
    checks: [
      'Graduation eligibility & specialisation match',
      'Live vs. self-paced study & exam schedule',
      'ROI, fee breakdown & EMI flexibility',
    ],
  },
  global: {
    tag: 'Global · International & Doctoral',
    title: 'Study Abroad & DBA',
    desc: 'Explore international study pathways and doctoral/executive research tracks for broader global opportunities.',
    chips: ['DBA', 'Global MBA', 'Pathway'],
    checks: [
      'Programme format, duration & entry criteria',
      'International pathway & progression details',
      'Total investment & application timeline',
    ],
  },
};

const progTabs = document.querySelectorAll('.prog-tab[data-stage]');
const stageTag = document.getElementById('stageTag');
const stageTitle = document.getElementById('stageTitle');
const stageDesc = document.getElementById('stageDesc');
const stageChips = document.getElementById('stageChips');
const stageChecks = document.getElementById('stageChecks');

progTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.stage;
    const data = key ? stageData[key] : null;
    if (!data) return;

    progTabs.forEach((t) => t.classList.toggle('active', t === tab));
    if (stageTag) stageTag.textContent = data.tag;
    if (stageTitle) stageTitle.textContent = data.title;
    if (stageDesc) stageDesc.textContent = data.desc;
    if (stageChips) {
      stageChips.innerHTML = data.chips.map((c) => `<span>${c}</span>`).join('');
    }
    if (stageChecks) {
      stageChecks.innerHTML = data.checks.map((item) => `<li>${item}</li>`).join('');
    }
  });
});

// FAQ: only one open at a time
document.querySelectorAll('.faq-list details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (detail.open) {
      document.querySelectorAll('.faq-list details').forEach((other) => {
        if (other !== detail) other.removeAttribute('open');
      });
    }
  });
});

// Form validation + mailto
const enquiryForm = document.getElementById('enquiryForm');
const formMessage = document.getElementById('formMessage');

enquiryForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = (document.getElementById('name')?.value ?? '').trim();
  const mobile = (document.getElementById('mobile')?.value ?? '').trim();
  const email = (document.getElementById('email')?.value ?? '').trim();
  const course = document.getElementById('course')?.value ?? '';
  const message = (document.getElementById('message')?.value ?? '').trim();

  // Basic client validation feedback
  if (!name || !mobile || !email || !course) {
    if (formMessage) {
      formMessage.style.color = '#c0392b';
      formMessage.textContent = 'Please fill in all required fields.';
    }
    return;
  }
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    if (formMessage) {
      formMessage.style.color = '#c0392b';
      formMessage.textContent = 'Enter a valid 10-digit Indian mobile number.';
    }
    return;
  }

  const subject = encodeURIComponent('Free counselling enquiry — Eduvoys India');
  let bodyText = `Name: ${name}\nMobile: ${mobile}\nEmail: ${email}\nInterest: ${course}`;
  if (message) bodyText += `\nMessage: ${message}`;
  const body = encodeURIComponent(bodyText);

  if (formMessage) {
    formMessage.style.color = '#193b96';
    formMessage.textContent =
      'Opening your email app. If it does not open, write to contact@eduvoysindia.com.';
  }
  window.location.href = `mailto:contact@eduvoysindia.com?subject=${subject}&body=${body}`;
});
