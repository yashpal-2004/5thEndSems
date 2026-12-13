(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const icon = (name, cls = '') => {
    const paths = {
      search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
      chevron: '<path d="m7 10 5 5 5-5"/>',
      box: '<rect x="4" y="4" width="16" height="16" rx="2"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      cross: '<path d="m6 6 12 12M18 6 6 18"/>',
      reset: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>',
      book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',
      clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3-1.5 1.5 1.5 0 0 0-3 1.5ZM8 11h8m-8 4h8m-8 4h5"/>',
      list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
      hub: '<rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="4" width="7" height="6" rx="1"/><rect x="8.5" y="15" width="7" height="6" rx="1"/><path d="M6.5 10v2h11v-2M12 12v3"/>',
      network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m10.8 7.2-4.5 8.6m6.9-8.6 4.5 8.6M7.5 18h9"/>',
      code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4m-2-11-4 14"/>'
    };
    return `<svg class="ui-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.book}</svg>`;
  };

  document.documentElement.setAttribute('data-theme', 'light');
  const hero = $('.hero');
  const navStack = $('.nav-stack');
  const main = $('.main');
  if (!hero || !navStack || !main) return;

  // One measured sticky block keeps the header and wrapped topic navigation together.
  const stickyShell = document.createElement('div');
  stickyShell.className = 'sticky-shell';
  hero.parentNode.insertBefore(stickyShell, hero);
  stickyShell.append(hero, navStack);
  const progressTrack = document.createElement('div');
  progressTrack.className = 'quiz-progress-track';
  progressTrack.setAttribute('role', 'progressbar');
  progressTrack.setAttribute('aria-label', 'MCQ completion');
  progressTrack.setAttribute('aria-valuemin', '0');
  progressTrack.setAttribute('aria-valuemax', '100');
  progressTrack.innerHTML = '<div class="quiz-progress-fill"></div>';
  stickyShell.appendChild(progressTrack);
  const setStickyHeight = () => document.documentElement.style.setProperty('--sticky-height', `${stickyShell.getBoundingClientRect().height}px`);
  setStickyHeight();
  if (window.ResizeObserver) new ResizeObserver(setStickyHeight).observe(stickyShell);
  window.addEventListener('resize', setStickyHeight);

  const heroRight = $('.hero-right');
  const score = $('#scoreDisplay');
  const search = $('#searchInput');
  const oldReset = $('.theme-btn');
  if (oldReset) {
    oldReset.className = 'reset-quiz-button';
    oldReset.type = 'button';
    oldReset.innerHTML = `${icon('reset')}<span>Reset quiz</span>`;
    oldReset.title = 'Clear saved MCQ answers';
    oldReset.onclick = () => window.resetMcqProgress();
    oldReset.hidden = true;
  }
  if (search) {
    search.placeholder = 'Search notes, code, numericals, MCQs…';
    search.setAttribute('aria-label', 'Search notes, code, numericals and MCQs');
    const searchMark = $('.search-bar > span:first-child');
    if (searchMark) searchMark.innerHTML = icon('search');
  }
  if (score) {
    score.setAttribute('aria-live', 'polite');
    score.hidden = true;
  }

  const sourceLinks = $$('.nav-stack .nav-pill');
  const linkLabels = new Map(sourceLinks.map(a => [a.getAttribute('href')?.slice(1), a.textContent.trim().replace(/\s+/g, ' ')]));
  const firstNav = $('.nav-stack .nav-bar');
  const secondNav = $('.nav-stack .lec-bar');
  if (secondNav) secondNav.hidden = true;
  if (firstNav) {
    firstNav.replaceChildren();
    firstNav.setAttribute('aria-label', 'Study topics');
    const primaryIds = ['blueprint'];
    const shortLabels = { blueprint: 'Guide', labs: 'Labs', tables: 'Tables' };
    const makeNavLink = id => {
      const a = document.createElement('a');
      a.className = 'nav-pill';
      a.href = `#${id}`;
      a.dataset.topicId = id;
      const full = linkLabels.get(id) || (id.startsWith('lec') ? `Lecture ${id.slice(3)}` : id);
      a.innerHTML = `<span class="nav-full">${full.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</span><span class="nav-short">${id.startsWith('lec') ? `L${id.slice(3)}` : (shortLabels[id] || full)}</span>`;
      a.setAttribute('aria-label', full);
      return a;
    };
    const utilityRow = document.createElement('div');
    utilityRow.className = 'nav-utility-row';
    primaryIds.forEach(id => { if ($(`#${CSS.escape(id)}`)) utilityRow.appendChild(makeNavLink(id)); });
    const more = document.createElement('details');
    more.className = 'nav-more';
    more.innerHTML = `<summary class="nav-pill"><span class="nav-full">More topics</span><span class="nav-short">More</span>${icon('chevron')}</summary><div class="nav-more-panel"></div>`;
    ['labs', 'tables', 'mistakes', 'subjective', 'aws', 'playbook', 'diagrams', 'match', 'comprehension'].forEach(id => {
      if ($(`#${CSS.escape(id)}`)) more.querySelector('.nav-more-panel').appendChild(makeNavLink(id));
    });
    const morePanel = $('.nav-more-panel', more);
    const placeMorePanel = () => {
      if (!more.open) return;
      const anchor = more.querySelector('summary').getBoundingClientRect();
      const panelWidth = Math.min(420, window.innerWidth - 20);
      morePanel.style.width = `${panelWidth}px`;
      const left = Math.max(10, Math.min(anchor.left, window.innerWidth - panelWidth - 10));
      morePanel.style.left = `${left}px`;
      morePanel.style.top = `${Math.max(10, Math.min(anchor.bottom + 4, window.innerHeight - morePanel.offsetHeight - 10))}px`;
    };
    more.addEventListener('toggle', () => requestAnimationFrame(placeMorePanel));
    window.addEventListener('resize', placeMorePanel);
    utilityRow.appendChild(more);
    firstNav.appendChild(utilityRow);
    const unitGrid = document.createElement('div');
    unitGrid.className = 'nav-unit-grid';
    for (let unitIndex = 0; unitIndex < 6; unitIndex++) {
      const firstLecture = unitIndex * 4 + 1;
      const lastLecture = firstLecture + 3;
      const unit = document.createElement('div');
      unit.className = 'nav-unit';
      unit.dataset.unit = String(unitIndex + 1);
      unit.setAttribute('role', 'group');
      unit.tabIndex = 0;
      unit.setAttribute('aria-label', `Unit ${unitIndex + 1}, Lectures ${firstLecture} to ${lastLecture}`);
      const lectureList = document.createElement('div');
      lectureList.className = 'nav-unit-lectures';
      for (let lecture = firstLecture; lecture <= lastLecture; lecture++) {
        const id = `lec${lecture}`;
        if ($(`#${CSS.escape(id)}`)) lectureList.appendChild(makeNavLink(id));
      }
      if (lectureList.childElementCount) {
        unit.dataset.lectureIds = [...lectureList.querySelectorAll('[data-topic-id]')].map(link => link.dataset.topicId).join(' ');
        const label = document.createElement('div');
        label.className = 'nav-unit-label';
        label.innerHTML = `<span class="nav-unit-full">UNIT ${unitIndex + 1} · LECTURES ${firstLecture}–${lastLecture}</span><span class="nav-unit-short">UNIT ${unitIndex + 1}</span>`;
        const doneMark = document.createElement('span');
        doneMark.className = 'nav-unit-done-mark';
        doneMark.hidden = true;
        doneMark.setAttribute('aria-hidden', 'true');
        doneMark.innerHTML = icon('check');
        label.appendChild(doneMark);
        unit.append(label, lectureList);
        unitGrid.appendChild(unit);
      }
    }
    firstNav.appendChild(unitGrid);
  }

  const pdfToolbarLinks = [
    ['Notes PDF', 'CN-D%20Doodle%20Notes.pdf', 'book', 'CN-D Doodle Notes', '112px'],
    ['Sample Paper', 'https://nst5.vercel.app/CN/Sample%20practice%20paper.pdf', 'clipboard', 'Sample Practice Paper', '132px'],
    ['Syllabus', 'https://nst5.vercel.app/CN/CN%20-%20End-Semester%20Exam%20Syllabus.pdf', 'list', 'End-Semester Exam Syllabus', '108px']
  ];
  const toolbarSearchBar = heroRight && $('.search-bar', heroRight);
  if (toolbarSearchBar) {
    toolbarSearchBar.classList.add('search-expand-pill');
    toolbarSearchBar.style.setProperty('--search-expanded-width', '230px');
  }
  if (heroRight) pdfToolbarLinks.forEach(([label, href, glyph, description, expandedWidth]) => {
    const link = document.createElement('a');
    link.className = 'pdf-toolbar-link expand-pill';
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = description;
    link.style.setProperty('--pill-expanded-width', expandedWidth);
    link.setAttribute('aria-label', `${description} PDF`);
    link.innerHTML = `${icon(glyph)}<span>${label}</span>`;
    heroRight.insertBefore(link, toolbarSearchBar || null);
  });

  const sections = $$('.main .section');
  const lectures = sections.filter(s => /^lec\d+$/.test(s.id));
  const lectureRoadmaps = {
    lec1: ['Network edge', 'Access networks', 'Packet core', 'Cables and infrastructure', 'Internet of networks'],
    lec2: ['Circuit and packet switching', 'Store-and-forward', 'Statistical multiplexing', 'Delay components', 'Throughput and loss'],
    lec3: ['Layering', 'OSI model', 'TCP/IP model', 'Encapsulation', 'PDUs and services'],
    lec4: ['Hubs and switches', 'Routers and firewalls', 'Network topologies', 'Load balancers', 'Cloud architecture'],
    lec5: ['Client/server and P2P', 'HTTP messages', 'Methods and status codes', 'HTTP versions', 'REST and CRUD'],
    lec6: ['Cryptography goals', 'Symmetric and asymmetric keys', 'Certificates', 'TLS handshake', 'HTTPS'],
    lec7: ['SMTP, IMAP and POP3', 'CDN purpose', 'Cache hit and miss', 'Caching layers', 'Cache behavior'],
    lec8: ['DNS hierarchy', 'Recursive and authoritative servers', 'Lookup sequence', 'DNS records', 'Route 53'],
    lec9: ['Ports and sockets', 'Multiplexing', 'UDP', 'TCP connection setup', 'Three-way handshake'],
    lec10: ['Checksums and RTT', 'Reliable transfer', 'Stop-and-wait', 'Sliding window', 'Go-Back-N and Selective Repeat'],
    lec11: ['Congestion window', 'Slow Start', 'AIMD', 'Fast retransmit/recovery', 'Congestion-control trace'],
    lec12: ['Load-balancer role', 'NLB vs ALB', 'Health checks', 'TLS termination', 'Auto Scaling and availability'],
    lec13: ['IPv4 structure', 'Classful addressing', 'Private ranges', 'CIDR prefixes', 'Address aggregation'],
    lec14: ['Borrow host bits', 'Subnet masks', 'Network and broadcast', 'Usable host ranges', 'VPC subnet design'],
    lec15: ['NAT and PAT', 'DHCP DORA', 'Route tables', 'Longest-prefix match', 'IGW vs NAT gateway'],
    lec16: ['ICMP messages', 'Ping', 'Traceroute and TTL', 'IPv6 addressing', 'Dual-stack transition'],
    lec17: ['Routing problem', 'Link-state and Dijkstra', 'Distance-vector and Bellman-Ford', 'Convergence', 'Count-to-infinity fixes']
  };
  lectures.forEach(section => {
    const body = $('.section-body', section), topics = lectureRoadmaps[section.id];
    if (!body || !topics) return;
    const flow = document.createElement('div'); flow.className = 'lecture-roadmap';
    flow.setAttribute('aria-label', 'Lecture topic roadmap');
    flow.innerHTML = `<span class="roadmap-title">Topic Roadmap</span><div class="roadmap-flow">${topics.map((name, i) => `${i ? '<span class="roadmap-arrow" aria-hidden="true">→</span>' : ''}<span class="roadmap-topic">${name}</span>`).join('')}</div>`;
    body.insertBefore(flow, body.firstChild);
  });
  const allMcq = $('#allmcq');
  const numericalSection = $('#numericals');
  const mcqBank = $('#mcqs');

  // Practice Hub is a separate view. Existing data and answer logic stay in place.
  const practice = document.createElement('section');
  practice.className = 'practice-view';
  practice.id = 'practiceHubView';
  practice.hidden = true;
  practice.innerHTML = `<div class="practice-toolbar"><button class="practice-mode-button active" type="button" data-mode="quizzes">Quizzes (MCQs)</button><button class="practice-mode-button" type="button" data-mode="numericals">Numericals</button></div><h1 class="practice-heading">Practice Hub</h1><p class="practice-intro" id="practiceIntro"></p><div class="practice-mode" id="quizMode"><h2 class="practice-heading">Quizzes (MCQs)</h2><p class="practice-intro">Choose a source, then narrow to a topic or subtopic. Each unique question appears once.</p><div class="quiz-overview" id="quizOverview"></div><h3>Topics</h3><div class="chip-row" id="quizTopicChips"></div><h3>Subtopics</h3><div class="chip-row" id="quizSubtopicChips"></div></div><div class="practice-mode" id="numericalMode" hidden><h2 class="practice-heading">Numericals</h2><p class="practice-intro">Practice sets are organized under the lectures they cover.</p><div id="numericalExtras"></div></div>`;
  main.parentNode.insertBefore(practice, main);
  const quizMode = $('#quizMode', practice);
  const numericalMode = $('#numericalMode', practice);
  const extras = $('#numericalExtras', practice);
  if (allMcq) quizMode.appendChild(allMcq);
  if (numericalSection) numericalMode.appendChild(numericalSection);
  if (mcqBank) {
    const mcqArchive = document.createElement('div');
    mcqArchive.id = 'mcqSourceArchive';
    mcqArchive.hidden = true;
    practice.appendChild(mcqArchive);
    mcqArchive.appendChild(mcqBank);
  }
  const allMcqHead = allMcq && $('.section-header', allMcq);
  if (allMcqHead) allMcqHead.hidden = true;
  if (numericalSection) { const h = $('.section-header', numericalSection); if (h) h.hidden = true; }

  // Preserve the original MCQ blocks in the quiz source; remove their lecture tabs from view.
  const mcqKey = block => typeof window.qKey === 'function' ? window.qKey(block) : (block.querySelector('.mcq-q')?.textContent || '').trim().toLowerCase();
  const uniqueMcqs = () => {
    const seen = new Set();
    return $$('.mcq-block:not(.mcq-clone)').filter(block => {
      if (!block.querySelector('.opt')) return false;
      const key = mcqKey(block);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  // Reshape each lecture into Theory and Code. Original subtopic tabs remain under Theory.
  lectures.forEach(section => {
    const body = $('.section-body', section);
    const oldBar = body && $('.tab-bar', body);
    if (!body || !oldBar || section.dataset.polished) return;
    section.dataset.polished = 'true';
    const tabs = [...oldBar.querySelectorAll('.tab')];
    const tabContents = tabs.map(tab => {
      const match = (tab.getAttribute('onclick') || '').match(/'([^']+)'/);
      return { tab, target: match && document.getElementById(match[1]), label: tab.textContent.trim() };
    }).filter(x => x.target);
    const theory = document.createElement('div');
    theory.className = 'lecture-theory-view';
    const code = document.createElement('div');
    code.className = 'lecture-code-view';
    code.hidden = true;
    const archive = document.createElement('div');
    archive.className = 'lecture-mcq-archive';
    archive.hidden = true;
    const moved = new Set();
    tabContents.forEach(item => {
      if (/mcq/i.test(item.label) || /-mcq$/i.test(item.target.id)) {
        item.tab.remove();
        item.target.classList.remove('active');
        item.target.dataset.practiceSource = 'quizzes';
        archive.appendChild(item.target);
        moved.add(item.target);
        return;
      }
    });
    const remaining = tabContents.filter(item => !moved.has(item.target));
    if (remaining.length && !remaining.some(item => item.tab.classList.contains('active'))) {
      remaining[0].tab.classList.add('active');
      remaining[0].target.classList.add('active');
    }
    const switcher = document.createElement('div');
    switcher.className = 'lecture-switcher';
    switcher.setAttribute('role', 'tablist');
    const theoryButton = document.createElement('button');
    theoryButton.type = 'button';
    theoryButton.className = 'view-tab active';
    theoryButton.textContent = 'Theory';
    theoryButton.setAttribute('role', 'tab');
    const codeButton = document.createElement('button');
    codeButton.type = 'button';
    codeButton.className = 'view-tab';
    codeButton.innerHTML = `${icon('code')}<span>Code</span>`;
    codeButton.setAttribute('role', 'tab');
    const setLectureView = view => {
      const isCode = view === 'code';
      theory.hidden = isCode;
      code.hidden = !isCode;
      theoryButton.classList.toggle('active', !isCode);
      codeButton.classList.toggle('active', isCode);
      theoryButton.setAttribute('aria-selected', String(!isCode));
      codeButton.setAttribute('aria-selected', String(isCode));
      setStickyHeight();
    };
    theoryButton.onclick = () => setLectureView('theory');
    codeButton.onclick = () => setLectureView('code');
    switcher.append(theoryButton, codeButton);
    const preExisting = [...body.children];
    body.insertBefore(switcher, body.firstChild);
    body.insertBefore(theory, switcher.nextSibling);
    body.insertBefore(code, theory.nextSibling);
    theory.appendChild(oldBar);
    oldBar.hidden = true;
    remaining.forEach((item, index) => {
      item.target.classList.add('lecture-topic-section');
      item.target.classList.remove('active');
      const normalizedLabel = item.label.replace(/\s+/g, ' ').trim().toLocaleLowerCase();
      $$('.section-body h3, .section-body h4', item.target).forEach(existingHeading => {
        if (existingHeading.textContent.replace(/\s+/g, ' ').trim().toLocaleLowerCase() === normalizedLabel) existingHeading.remove();
      });
      const heading = document.createElement('h3');
      heading.className = 'lecture-topic-heading';
      heading.textContent = `${index + 1}. ${item.label}`;
      item.target.prepend(heading);
    });
    preExisting.forEach(node => {
      if (node === oldBar || node === switcher || node === theory || node === code) return;
      if (node.classList?.contains('tab-content') && moved.has(node)) return;
      theory.appendChild(node);
    });
    const codeBlocks = $$('.tab-content pre:not(.mermaid), .tab-content .code-label + pre', section).filter(pre => !pre.closest('.lecture-mcq-archive'));
    const seenCode = new Set();
    codeBlocks.forEach(pre => {
      const value = pre.textContent.trim();
      if (!value || seenCode.has(value)) return;
      seenCode.add(value);
      const label = pre.previousElementSibling?.classList.contains('code-label') ? pre.previousElementSibling.cloneNode(true) : null;
      if (label) code.appendChild(label);
      code.appendChild(pre.cloneNode(true));
    });
    if (!codeBlocks.length) {
      const note = document.createElement('p');
      note.className = 'code-empty';
      note.textContent = 'No separate code snippets for this lecture.';
      code.appendChild(note);
    }
    body.appendChild(archive);
    code.hidden = true;
  });

  // File the standalone numerical drill under the lectures it covers, leaving the hub as a locator.
  if (numericalSection) {
    const drillBody = $('.section-body', numericalSection);
    const panelFor = new Map();
    const getPanel = lectureId => {
      if (panelFor.has(lectureId)) return panelFor.get(lectureId);
      const lecture = lectures.find(item => item.id === lectureId);
      const theoryView = lecture && $('.lecture-theory-view', lecture);
      if (!theoryView) return null;
      const panel = document.createElement('section');
      panel.className = 'lecture-topic-section lecture-numerical-practice';
      const heading = document.createElement('h3');
      heading.className = 'lecture-topic-heading';
      heading.textContent = 'Extra numerical practice';
      panel.appendChild(heading);
      theoryView.appendChild(panel);
      panelFor.set(lectureId, panel);
      return panel;
    };
    if (drillBody) {
      const blocks = [...drillBody.querySelectorAll(':scope > .mcq-block')];
      const staticNodes = [...drillBody.children].filter(node => !node.matches('.mcq-block') && !(node.matches('h3') && /solved problems/i.test(node.textContent)));
      staticNodes.forEach(node => {
        const lectureId = node.matches('.callout-danger') ? 'lec13' : 'lec14';
        getPanel(lectureId)?.appendChild(node);
      });
      blocks.forEach(block => {
        const badge = $('.badge', block)?.textContent.trim() || '';
        const number = Number(badge.match(/N(\d+)/i)?.[1]);
        const lectureId = number === 8 ? 'lec13' : number === 9 || number === 11 ? 'lec2' : number === 10 ? 'lec11' : 'lec14';
        getPanel(lectureId)?.appendChild(block);
      });
      const note = document.createElement('p');
      note.textContent = 'The numerical drill has been filed under Lectures 2, 11, 13 and 14.';
      drillBody.replaceChildren(note);
    }
  }

  const diagramsSection = $('#diagrams');
  const diagramsBody = diagramsSection && $('.section-body', diagramsSection);
  if (diagramsBody) {
    const extraDiagrams = {
      lec13: [{ title: 'IPv4 address and CIDR prefix', source: `flowchart LR
  IP["IPv4 address · 32 bits"] --> Prefix["Network prefix · /24"]
  IP --> Host["Host bits · 32 − prefix"]
  Prefix --> Network["Network address"]
  Host --> Hosts["Host capacity · 2^h"]
  Network --> Aggregate["CIDR aggregation"]` }],
      lec15: [{ title: 'DHCP DORA and outbound NAT/PAT', source: `sequenceDiagram
  participant C as Client
  participant D as DHCP server
  participant R as Router / NAT
  participant I as Internet
  C->>D: Discover
  D-->>C: Offer · IP, mask, gateway, DNS
  C->>D: Request
  D-->>C: ACK · lease starts
  C->>R: Private source IP:port
  R->>R: PAT maps to public IP:port
  R->>I: Route to destination` }],
      lec16: [{ title: 'Traceroute uses TTL and ICMP', source: `sequenceDiagram
  participant U as User
  participant R1 as Router 1
  participant R2 as Router 2
  participant D as Destination
  U->>R1: Probe · TTL 1
  R1-->>U: ICMP Time Exceeded
  U->>R1: Probe · TTL 2
  R1->>R2: TTL decreases to 1
  R2-->>U: ICMP Time Exceeded
  U->>D: Probe · larger TTL
  D-->>U: Reply identifies destination
  Note over U,D: IPv6 uses 128-bit addresses and ICMPv6` }],
      lec17: [{ title: 'Link-state and distance-vector routing', source: `flowchart LR
  subgraph LS[Link state]
    LSInfo["Flood link information"] --> Map["Build topology map"] --> Dij["Dijkstra"] --> LSRoute["Lowest total cost"]
  end
  subgraph DV[Distance vector]
    Neigh["Exchange distances with neighbours"] --> Bell["Bellman-Ford"] --> DVRoute["Lowest advertised hop/cost"]
  end
  Failure["Link failure"] --> LSInfo
  Failure --> Neigh` }],
      lec18: [{ title: 'RIP, OSPF and BGP roles', source: `flowchart TD
  AS["Autonomous system"] --> IGP["Inside the AS · IGP"]
  IGP --> RIP["RIP · hop count"]
  IGP --> OSPF["OSPF · link cost + Dijkstra"]
  AS --> BGP["Between ASes · BGP"]
  BGP --> Prefix["Advertise IP prefixes"]
  Prefix --> Policy["AS_PATH + operator policy"]` }],
      lec19: [{ title: 'Subnet filters and stateful security groups', source: `flowchart LR
  Internet --> NACL["Subnet NACL · stateless"]
  NACL --> SG["Instance security group · stateful"]
  SG --> EC2["EC2 instance"]
  EC2 --> Reply["Reply traffic"]
  Reply --> SG
  Reply --> NACL
  NACL -.->|check outbound rule too| Internet
  SG -.->|tracked reply allowed| Internet` }],
      lec20: [{ title: 'Network attacks and AWS protections', source: `flowchart LR
  Threats["Threats"] --> MITM["MITM"]
  Threats --> DDoS["DDoS"]
  MITM --> TLS["ACM certificates + TLS"]
  DDoS --> Shield["AWS Shield"]
  Requests["Web requests"] --> WAF["AWS WAF · inspect/filter"]
  WAF --> App["Application"]
  Events["VPC Flow Logs"] --> Audit["Visibility + investigation"]` }],
      lec21: [{ title: 'ARP resolution and Ethernet delivery', source: `sequenceDiagram
  participant A as Host A
  participant LAN as Local network
  participant B as Host B
  A->>LAN: ARP broadcast · who has target IP?
  B-->>LAN: ARP reply · target MAC address
  A->>B: Ethernet frame · destination MAC
  Note over A,B: IP routes between networks; MAC delivers on one link` }],
      lec22: [{ title: 'Wi-Fi CSMA/CA and frame error detection', source: `flowchart TD
  Sense["Sense channel"] --> Idle{"Channel idle?"}
  Idle -- no --> Wait["Wait / freeze backoff"] --> Sense
  Idle -- yes --> Backoff["Random backoff reaches zero"]
  Backoff --> Send["Transmit frame"] --> CRC["Receiver checks FCS / CRC"]
  CRC --> Good{"Frame valid?"}
  Good -- yes --> ACK["ACK"]
  Good -- no --> Retry["Retry with new backoff"] --> Sense` }],
      lec23: [{ title: 'Physical media and channel capacity', source: `flowchart LR
  Bits["Bits"] --> Encode["Encode as signal"]
  Encode --> Medium{"Transmission medium"}
  Medium --> Copper["Copper · electrical"]
  Medium --> Fibre["Fibre · light"]
  Medium --> Radio["Wireless · radio"]
  Copper --> Receive["Receiver decodes bits"]
  Fibre --> Receive
  Radio --> Receive
  Capacity["Shannon: C = B log₂(1 + S/N)"] -.->|upper bound| Medium` }],
      lec24: [
        { title: 'VPC peering and Transit Gateway', source: `flowchart LR
  A["VPC A"] <-->|direct, non-transitive| B["VPC B"]
  A --> TGW["Transit Gateway"]
  B --> TGW
  C["VPC C"] --> TGW
  TGW --> Routes["Central route tables"]` },
        { title: 'CloudFront request path', source: `sequenceDiagram
  participant U as User
  participant R as Route 53
  participant E as CloudFront edge
  participant A as ALB
  participant S as EC2 service
  U->>R: Resolve domain
  R-->>U: Edge address
  U->>E: HTTPS request
  alt Cache hit
    E-->>U: Cached response
  else Cache miss / dynamic
    E->>A: Forward to origin
    A->>S: Route to service
    S-->>U: Response via edge
  end` }
      ]
    };
    const catalog = document.createElement('div');
    catalog.className = 'lecture-diagram-catalog';
    const catalogHeading = document.createElement('h3');
    catalogHeading.textContent = 'Lecture-wise diagrams';
    const catalogIntro = document.createElement('p');
    catalogIntro.textContent = 'Open a unit, then choose a lecture to review its diagrams.';
    const unitGrid = document.createElement('div');
    unitGrid.className = 'diagram-unit-grid';
    catalog.append(catalogHeading, catalogIntro, unitGrid);
    for (let unitIndex = 0; unitIndex < 6; unitIndex++) {
      const unit = document.createElement('details');
      unit.className = 'diagram-unit';
      const unitSummary = document.createElement('summary');
      const firstLecture = unitIndex * 4 + 1;
      const lastLecture = firstLecture + 3;
      unitSummary.textContent = `Unit ${unitIndex + 1} · Lectures ${firstLecture}–${lastLecture}`;
      unit.appendChild(unitSummary);
      for (let lectureNumber = firstLecture; lectureNumber <= lastLecture; lectureNumber++) {
        const lectureId = `lec${lectureNumber}`;
        const lecture = lectures.find(item => item.id === lectureId);
        if (!lecture) continue;
        const entry = document.createElement('details');
        entry.className = 'diagram-lecture';
        const titleNode = $('.section-title', lecture)?.cloneNode(true);
        titleNode?.querySelectorAll('svg, .section-tag').forEach(node => node.remove());
        const title = titleNode?.textContent.replace(/\s+/g, ' ').trim() || `Lecture ${lectureNumber}`;
        const summary = document.createElement('summary');
        summary.textContent = title;
        const content = document.createElement('div');
        content.className = 'diagram-lecture-content';
        const lectureSources = $$('pre.mermaid', lecture).map((pre, index) => ({
          title: pre.closest('.tab-content')?.querySelector('h3, h4')?.textContent.replace(/\s+/g, ' ').trim() || `Lecture ${lectureNumber} diagram ${index + 1}`,
          source: pre.textContent.trim()
        }));
        const diagrams = lectureSources.length ? lectureSources : (extraDiagrams[lectureId] || []);
        diagrams.forEach(diagram => {
          const card = document.createElement('article');
          card.className = 'lecture-diagram-card';
          const heading = document.createElement('h4');
          heading.textContent = diagram.title;
          const pre = document.createElement('pre');
          pre.className = 'mermaid';
          pre.textContent = diagram.source;
          card.append(heading, pre);
          content.appendChild(card);
        });
        if (!diagrams.length) {
          const note = document.createElement('p');
          note.textContent = 'No separate diagram is in this lecture yet.';
          content.appendChild(note);
        }
        entry.append(summary, content);
        unit.appendChild(entry);
      }
      unitGrid.appendChild(unit);
    }
    const tabBar = $('.tab-bar', diagramsBody);
    diagramsBody.insertBefore(catalog, tabBar || null);
  }

  const srcSelect = $('#mcqSrc');
  const topicSelect = $('#mcqTopic');
  const statusSelect = $('#mcqStatus');
  const mcqHost = $('#allMcqList');
  const overview = $('#quizOverview');
  const topicChips = $('#quizTopicChips');
  const subtopicChips = $('#quizSubtopicChips');
  const esc = text => String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const unique = uniqueMcqs();
  const uniqueByKey = new Map(unique.map(block => [mcqKey(block), block]));

  // Prune duplicate question copies in the existing cloned quiz list without changing source data.
  const pruneClones = () => {
    if (!mcqHost) return;
    const seen = new Set();
    $$('.mcq-clone', mcqHost).forEach(block => {
      const key = mcqKey(block);
      if (seen.has(key)) block.remove();
      else seen.add(key);
    });
    $$('.mcq-group-head', mcqHost).forEach(head => {
      if (!head.nextElementSibling?.classList.contains('mcq-clone')) head.remove();
    });
  };
  if (mcqHost && window.MutationObserver) new MutationObserver(() => queueMicrotask(pruneClones)).observe(mcqHost, { childList: true });
  pruneClones();

  const getSource = block => block.dataset.src || 'Other questions';
  const getTopic = block => block.dataset.topic || 'General';
  const countFiltered = (source, topic = 'all') => unique.filter(block => (source === 'all' || getSource(block) === source) && (topic === 'all' || getTopic(block) === topic)).length;
  const fillChips = (host, items, current, onPick, withCounts = true) => {
    if (!host) return;
    host.replaceChildren();
    items.forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `mcq-chip${item.value === current ? ' active' : ''}`;
      button.textContent = withCounts ? `${item.label} (${item.count})` : item.label;
      button.setAttribute('aria-pressed', String(item.value === current));
      button.onclick = () => onPick(item.value);
      host.appendChild(button);
    });
  };
  const selectedSource = () => srcSelect?.value || 'all';
  const selectedTopic = () => topicSelect?.value || 'all';
  const sourceItems = [...new Set(unique.map(getSource))].map(source => ({ value: source, label: source, count: countFiltered(source) }));
  const setFilters = (source = 'all', topic = 'all') => {
    if (!srcSelect || !topicSelect) return;
    srcSelect.value = [...srcSelect.options].some(o => o.value === source) ? source : 'all';
    srcSelect.dispatchEvent(new Event('change', { bubbles: true }));
    topicSelect.value = [...topicSelect.options].some(o => o.value === topic) ? topic : 'all';
    topicSelect.dispatchEvent(new Event('change', { bubbles: true }));
    requestAnimationFrame(pruneClones);
  };
  const renderQuizChips = () => {
    const source = selectedSource();
    const sources = sourceItems;
    if (overview) {
      overview.replaceChildren();
      sources.forEach(item => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `hub-card${item.value === source ? ' active' : ''}`;
        card.innerHTML = `<strong>${esc(item.label)}</strong><small>${item.count} unique question${item.count === 1 ? '' : 's'}</small>`;
        card.setAttribute('aria-pressed', String(item.value === source));
        card.onclick = () => setFilters(item.value, 'all');
        overview.appendChild(card);
      });
    }
    const topicList = [...new Set(unique.filter(block => source === 'all' || getSource(block) === source).map(getTopic))]
      .map(topic => ({ value: topic, label: topic, count: countFiltered(source, topic) }));
    fillChips(topicChips, [{ value: 'all', label: source === 'all' ? 'All topics' : 'All subtopics', count: countFiltered(source) }, ...topicList], selectedTopic(), value => setFilters(source, value));
    const visibleTopics = selectedTopic() === 'all' ? topicList : topicList.filter(item => item.value === selectedTopic());
    fillChips(subtopicChips, visibleTopics, selectedTopic(), value => setFilters(source, value));
    const title = $('#practiceIntro');
    if (title) title.textContent = `${unique.length} unique MCQs across ${sourceItems.length} sources.`;
  };
  if (srcSelect && topicSelect) {
    srcSelect.addEventListener('change', () => requestAnimationFrame(renderQuizChips));
    topicSelect.addEventListener('change', () => requestAnimationFrame(renderQuizChips));
    renderQuizChips();
  }

  // Score is based on distinct question keys, so copies of a question count once.
  window.updateScore = function updateUniqueScore() {
    const byKey = new Map();
    $$('.mcq-block:not(.mcq-clone)').filter(block => block.querySelector('.opt')).forEach(block => {
      const key = mcqKey(block);
      if (!byKey.has(key)) byKey.set(key, block);
    });
    let answered = 0, correctCount = 0;
    byKey.forEach(block => {
      if (!block.dataset.answered) return;
      answered++;
      if (!block.querySelector('.opt.wrong')) correctCount++;
    });
    if (score) score.innerHTML = `MCQ answered: <strong>${answered}/${byKey.size}</strong> · correct: <strong>${correctCount}</strong>`;
    const percent = byKey.size ? Math.round(answered * 100 / byKey.size) : 0;
    $('.quiz-progress-fill', progressTrack).style.width = `${percent}%`;
    progressTrack.setAttribute('aria-valuenow', String(percent));
  };
  window.updateScore();

  const notesSections = sections.filter(section => !['allmcq', 'numericals', 'mcqs'].includes(section.id));

  // Keep topic completion separate from quiz answers, following the MCA dashboard pattern.
  const topicCompletionKey = 'cn_endsem_completed_topics';
  const legacyTopicCompletionKey = 'cn-endsem-lectures-done';
  const topicIds = lectures.map(section => section.id);
  let completedTopics = {};
  try {
    const saved = JSON.parse(localStorage.getItem(topicCompletionKey) || '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) completedTopics = saved;
  } catch (_) { completedTopics = {}; }
  try {
    const legacy = JSON.parse(localStorage.getItem(legacyTopicCompletionKey) || '{}');
    if (legacy && typeof legacy === 'object' && !Array.isArray(legacy)) {
      let changed = false;
      Object.keys(legacy).forEach(id => { if (!(id in completedTopics)) { completedTopics[id] = legacy[id]; changed = true; } });
      if (changed) localStorage.setItem(topicCompletionKey, JSON.stringify(completedTopics));
    }
  } catch (_) {}
  Object.keys(completedTopics).forEach(id => { if (!topicIds.includes(id)) delete completedTopics[id]; });
  const topicProgress = document.createElement('div');
  topicProgress.className = 'topic-progress-display';
  topicProgress.setAttribute('aria-live', 'polite');
  if (heroRight) heroRight.insertBefore(topicProgress, score || heroRight.firstChild);
  const updateTopicCompletion = () => {
    const completedCount = topicIds.filter(id => completedTopics[id]).length;
    const completionPercent = topicIds.length ? Math.round(completedCount * 100 / topicIds.length) : 0;
    topicProgress.textContent = `Lectures done: ${completedCount}/${topicIds.length} · ${completionPercent}%`;
    $$('.nav-pill[data-topic-id]', firstNav).forEach(link => {
      const done = !!completedTopics[link.dataset.topicId];
      link.classList.toggle('done-pill', done);
      let badge = $('.topic-done-mark', link);
      if (done && !badge) {
        badge = document.createElement('span');
        badge.className = 'topic-done-mark';
        badge.setAttribute('aria-hidden', 'true');
        badge.innerHTML = icon('check');
        link.appendChild(badge);
      } else if (!done && badge) badge.remove();
    });
    $$('.nav-unit', firstNav).forEach(unit => {
      const lectureIds = unit.dataset.lectureIds.split(' ');
      const unitDone = lectureIds.length === 4 && lectureIds.every(id => !!completedTopics[id]);
      unit.classList.toggle('unit-done', unitDone);
      const mark = $('.nav-unit-done-mark', unit);
      if (mark) mark.hidden = !unitDone;
    });
    $$('.recommended-study-order-list a[href^="#lec"]', document).forEach(link => {
      const lectureId = link.getAttribute('href').slice(1);
      link.classList.toggle('study-order-done', !!completedTopics[lectureId]);
      link.setAttribute('aria-label', `${link.textContent.trim()}${completedTopics[lectureId] ? ', completed' : ''}`);
    });
    $$('.topic-done-button').forEach(button => {
      const done = !!completedTopics[button.dataset.topicId];
      button.classList.toggle('done', done);
      button.setAttribute('aria-pressed', String(done));
      button.innerHTML = `${icon(done ? 'check' : 'box')}<span>${done ? 'Done' : 'Mark done'}</span>`;
      button.title = done ? 'Mark this topic as not done' : 'Mark this topic as done';
    });
  };
  lectures.forEach(section => {
    const header = $('.section-header', section);
    if (!header) return;
    const actions = document.createElement('span');
    actions.className = 'topic-header-actions';
    const button = document.createElement('button');
    button.className = 'topic-done-button';
    button.type = 'button';
    button.dataset.topicId = section.id;
    button.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      if (completedTopics[section.id]) delete completedTopics[section.id];
      else completedTopics[section.id] = true;
      try { localStorage.setItem(topicCompletionKey, JSON.stringify(completedTopics)); } catch (_) { }
      updateTopicCompletion();
    });
    const chevron = $('.chevron', header);
    if (chevron) { header.insertBefore(actions, chevron); actions.append(button, chevron); }
    else { header.appendChild(actions); actions.appendChild(button); }
  });
  updateTopicCompletion();

  // Replace the old multi-row category strip with a wrapped, compact notes navigator.
  // Bind section navigation only to the top-level topic links. The More topics
  // summary is a disclosure control, so leave its native click behavior intact.
  const primaryNavLinks = $$('.nav-pill[data-topic-id]', firstNav).filter(link => !link.closest('.nav-more-panel'));
  primaryNavLinks.forEach(link => {
    const id = link.dataset.topicId;
    link.addEventListener('click', event => {
      event.preventDefault();
      openSection(id, true);
    });
  });
  $$('.nav-more-panel .nav-pill[data-topic-id]', firstNav).forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    firstNav.querySelector('.nav-more').open = false;
    openSection(link.dataset.topicId, true);
  }));

  const modeButtons = $$('.practice-mode-button', practice);
  const setPracticeMode = mode => {
    const quizzes = mode !== 'numericals';
    quizMode.hidden = !quizzes;
    numericalMode.hidden = quizzes;
    modeButtons.forEach(button => {
      const active = button.dataset.mode === (quizzes ? 'quizzes' : 'numericals');
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (!quizzes) numericalSection?.classList.remove('collapsed');
    window.updateScore();
    setStickyHeight();
  };
  modeButtons.forEach(button => button.addEventListener('click', () => setPracticeMode(button.dataset.mode)));
  const backButton = document.createElement('button');
  backButton.type = 'button';
  backButton.className = 'back-notes-button';
  backButton.innerHTML = `${icon('book')}<span>Back to notes</span>`;
  backButton.hidden = true;
  backButton.onclick = () => openSection(window.lastNoteSection || 'lec1', true);
  const hubButton = document.createElement('button');
  hubButton.type = 'button';
  hubButton.className = 'practice-hub-button expand-pill';
  hubButton.style.setProperty('--pill-expanded-width', '132px');
  hubButton.innerHTML = `${icon('hub')}<span>Practice Hub</span>`;
  hubButton.onclick = () => openPractice('quizzes', true);
  if (heroRight) heroRight.insertBefore(hubButton, oldReset || null), heroRight.appendChild(backButton);
  const mapButton = document.createElement('button');
  mapButton.type = 'button'; mapButton.className = 'practice-hub-button expand-pill';
  mapButton.style.setProperty('--pill-expanded-width', '112px');
  mapButton.innerHTML = `${icon('book')}<span>Topic Map</span>`;
  const topicMap = document.createElement('main'); topicMap.className = 'main cn-topic-map'; topicMap.hidden = true;
  topicMap.innerHTML = '<div class="tm-head"><h2>Topic Map</h2><span class="tm-sub">All 24 lectures grouped by course unit.</span></div><div class="tm-tools"><input type="search" class="cn-map-search" placeholder="Filter lectures or concepts" aria-label="Filter topic map"><button class="btn" type="button" data-map-expand>Expand all</button><button class="btn" type="button" data-map-collapse>Collapse all</button></div><div class="cn-map-list"></div><p class="tm-empty cn-map-empty" hidden>No matching lectures.</p>';
  main.parentNode.insertBefore(topicMap, main);
  const mapList = $('.cn-map-list', topicMap), mapSearch = $('.cn-map-search', topicMap);
  const unitSpecs = [
    ['A', 'Unit 1 · Foundations and application services', 'Internet, core, layers, devices, HTTP, security, email, DNS', 1, 8],
    ['B', 'Unit 2 · Transport and congestion', 'Transport protocols, reliable delivery, congestion control and load balancing', 9, 12],
    ['C', 'Unit 3 · Network layer and routing', 'IPv4, subnetting, NAT, ICMP, IPv6 and routing protocols', 13, 18],
    ['D', 'Unit 4 · Security, physical networks and cloud', 'Network security, physical layer, wireless and cloud connectivity', 19, 24]
  ];
  const unitGroups = unitSpecs.map(([letter, title, desc, first, last]) => {
    const group = document.createElement('section'); group.className = 'tm-group cn-map-unit';
    group.dataset.first = first; group.dataset.last = last;
    group.innerHTML = `<header><span class="tm-ltr">${letter}</span><div><h3>${title}</h3><p>${desc}</p></div><span class="tm-cnt">${last-first+1} lectures</span></header><div class="tm-topics"></div>`;
    mapList.appendChild(group); return group;
  });
  lectures.forEach((section, index) => {
    const title = ($('.section-title', section)?.textContent.trim().replace(/\s+/g, ' ') || `Lecture ${index + 1}`).replace(/^\d+\s*\.\s*/, '').trim();
    const topics = $$('.section-body h3, .section-body h4', section).map(h=>h.textContent.trim()).filter(Boolean).slice(0,14);
    const card = document.createElement('details'); card.className = 'tm-topic'; card.dataset.topicId=section.id; card.dataset.search=(title+' '+topics.join(' ')).toLowerCase();
    card.innerHTML = `<summary><span class="tm-no">${String(index+1).padStart(2,'0')}</span><span class="tm-tt"><b>${title.replace(/</g,'&lt;')}</b><small>${topics.slice(0,3).join(' · ')}</small></span><span class="tm-chips"><span class="tm-chip">${topics.length} topics</span></span></summary><div class="tm-inner"><h4>Topics covered</h4><ul>${topics.map(t=>`<li>${t.replace(/</g,'&lt;')}</li>`).join('')}</ul><button class="btn primary" type="button">Open lecture</button></div>`;
    $('button', card).onclick = () => { topicMap.hidden=true; openSection(section.id,true); };
    const group=unitGroups.find(g=>index+1>=Number(g.dataset.first)&&index+1<=Number(g.dataset.last)); group.querySelector('.tm-topics').appendChild(card);
  });
  mapSearch.addEventListener('input', () => { const q=mapSearch.value.trim().toLowerCase(); let shown=0; $$('.tm-topic',mapList).forEach(c=>{c.hidden=!!q&&!c.dataset.search.includes(q);if(!c.hidden)shown++}); $$('.cn-map-unit',mapList).forEach(g=>g.hidden=!$$('.tm-topic',g).some(c=>!c.hidden)); $('.cn-map-empty',topicMap).hidden=!!shown; });
  $('[data-map-expand]',topicMap).onclick=()=>$$('.tm-topic:not([hidden])',mapList).forEach(d=>d.open=true);
  $('[data-map-collapse]',topicMap).onclick=()=>$$('.tm-topic',mapList).forEach(d=>d.open=false);
  if (heroRight) heroRight.insertBefore(mapButton, hubButton);
  mapButton.onclick = () => { main.hidden=true; practice.hidden=true; topicMap.hidden=false; hubButton.hidden=false; backButton.hidden=false; if (score) score.hidden=true; if (oldReset) oldReset.hidden=true; scrollTo(0,0); };
  backButton.addEventListener('click', () => { topicMap.hidden=true; main.hidden=false; });

  function openSection(id, updateHash = false, target = null) {
    if (['allmcq', 'numericals', 'mcqs'].includes(id)) {
      openPractice(id === 'numericals' ? 'numericals' : 'quizzes', updateHash);
      return;
    }
    const section = document.getElementById(id)?.closest('.section') || document.getElementById(id);
    if (!section || !section.classList?.contains('section') || !main.contains(section)) return;
    window.lastNoteSection = section.id;
    practice.hidden = true;
    main.hidden = false;
    if (score) score.hidden = true;
    if (oldReset) oldReset.hidden = true;
    hubButton.hidden = false;
    backButton.hidden = true;
    notesSections.forEach(item => {
      item.style.display = item === section ? '' : 'none';
      item.classList.remove('collapsed');
    });
    $$('.nav-pill', firstNav).forEach(link => link.classList.toggle('active', link.dataset.topicId === section.id));
    $$('.nav-unit', firstNav).forEach(unit => unit.classList.toggle('active-unit', Boolean($('.nav-pill.active[data-topic-id]', unit))));
    if (target && target.closest('.tab-content')) {
      const targetTab = $$('.tab', section).find(tab => (tab.getAttribute('onclick') || '').includes(`'${target.closest('.tab-content').id}'`));
      if (targetTab && typeof window.showTab === 'function') window.showTab(targetTab, target.closest('.tab-content').id);
    }
    if (target?.closest('.lecture-code-view')) {
      const codeButton = $('.view-tab:nth-child(2)', section);
      codeButton?.click();
    } else {
      $('.view-tab:first-child', section)?.click();
    }
    if (updateHash) history.replaceState(null, '', `#${section.id}`);
    setStickyHeight();
    requestAnimationFrame(() => {
      const point = target || $('.section-header', section);
      const y = point.getBoundingClientRect().top + window.scrollY - stickyShell.getBoundingClientRect().height - 12;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      if (target) flash(target);
    });
  }

  function openPractice(mode = 'quizzes', updateHash = false) {
    window.lastNoteSection ||= 'lec1';
    main.hidden = true;
    practice.hidden = false;
    if (score) score.hidden = false;
    if (oldReset) oldReset.hidden = false;
    hubButton.hidden = true;
    backButton.hidden = false;
    setPracticeMode(mode);
    if (updateHash) history.replaceState(null, '', `#practice-${mode}`);
    setStickyHeight();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.openStudySection = openSection;
  window.openPracticeHub = openPractice;
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = decodeURIComponent(link.getAttribute('href').slice(1));
    if (id.startsWith('practice-')) { event.preventDefault(); openPractice(id.endsWith('numericals') ? 'numericals' : 'quizzes', true); return; }
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const section = target.closest('.section');
    if (section?.id === 'numericals' || section?.id === 'allmcq' || section?.id === 'mcqs') {
      openPractice(section.id === 'numericals' ? 'numericals' : 'quizzes', true);
      return;
    }
    if (section) openSection(section.id, true, target);
  });
  window.addEventListener('hashchange', () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id.startsWith('practice-')) openPractice(id.endsWith('numericals') ? 'numericals' : 'quizzes');
    else if (id && document.getElementById(id)?.closest('.section')) openSection(id, false, document.getElementById(id));
  });

  // Replace text check/cross glyphs with consistent inline stroke icons; Mermaid source uses words.
  $$('.chevron').forEach(node => { node.innerHTML = icon('chevron'); });
  $$('.section-header').forEach(node => node.removeAttribute('onclick'));
  $$('.callout').forEach(box => { if (/in one minute|tl;\s*dr/i.test(box.textContent)) box.classList.add('one-minute'); });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const replacements = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (!parent || /^(SCRIPT|STYLE|SVG)$/.test(parent.tagName) || parent.closest('pre.mermaid')) continue;
    if (/[✓✗]/.test(node.nodeValue)) replacements.push(node);
  }
  replacements.forEach(node => {
    const parts = node.nodeValue.split(/([✓✗])/g);
    const fragment = document.createDocumentFragment();
    parts.forEach(part => {
      if (part === '✓' || part === '✗') {
        const span = document.createElement('span');
        span.className = `answer-mark ${part === '✓' ? 'answer-correct' : 'answer-incorrect'}`;
        span.setAttribute('aria-label', part === '✓' ? 'correct' : 'incorrect');
        span.innerHTML = icon(part === '✓' ? 'check' : 'cross');
        fragment.appendChild(span);
      } else if (part) fragment.appendChild(document.createTextNode(part));
    });
    node.replaceWith(fragment);
  });
  $$('pre.mermaid').forEach(pre => { pre.textContent = pre.textContent.replaceAll('✓', 'OK').replaceAll('✗', 'X'); });

  // Search index includes full MCQ prompts, options and explanations, notes, code and calculations.
  const inputOriginal = $('#searchInput');
  let input = inputOriginal;
  const searchBar = $('.search-bar');
  if (inputOriginal && searchBar) {
    input = inputOriginal.cloneNode(true);
    inputOriginal.replaceWith(input);
  }
  const searchCount = $('#searchCount');
  const dropdown = document.createElement('div');
  dropdown.className = 'search-results';
  dropdown.setAttribute('role', 'listbox');
  dropdown.hidden = true;
  searchBar?.appendChild(dropdown);
  const placeSearchDropdown = () => {
    if (dropdown.hidden || !searchBar) return;
    const anchor = searchBar.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
    const panelWidth = Math.min(420, viewportWidth - 20);
    const left = Math.max(10, Math.min(anchor.left, viewportWidth - panelWidth - 10));
    const spaceBelow = Math.max(100, viewportHeight - anchor.bottom - 10);
    dropdown.style.left = `${left}px`;
    dropdown.style.top = `${anchor.bottom + 6}px`;
    dropdown.style.width = `${panelWidth}px`;
    dropdown.style.maxHeight = `${Math.min(520, viewportHeight * .65, spaceBelow)}px`;
  };
  window.addEventListener('resize', placeSearchDropdown);
  window.addEventListener('scroll', placeSearchDropdown, true);
  const searchIndex = [];
  const addSearchEntry = entry => {
    const text = (entry.node?.innerText || entry.node?.textContent || '').replace(/\s+/g, ' ').trim();
    if (text.length < 5) return;
    searchIndex.push({ ...entry, text, folded: text.toLocaleLowerCase() });
  };
  unique.forEach(block => addSearchEntry({ type: 'MCQ', topic: `${getSource(block)} · ${getTopic(block)}`, title: block.querySelector('.mcq-q')?.textContent.trim() || 'Question', node: block, key: mcqKey(block), source: getSource(block), subtopic: getTopic(block), practice: true }));
  notesSections.forEach(section => {
    const sectionName = $('.section-title', section)?.textContent.trim().replace(/\s+/g, ' ') || section.id;
    $$('.tab-content', section).forEach(tabContent => {
      if (tabContent.closest('.lecture-mcq-archive')) return;
      const button = $$('.tab', section).find(item => (item.getAttribute('onclick') || '').includes(`'${tabContent.id}'`));
      const subtopic = button?.textContent.trim() || sectionName;
      $$('h3, h4, p, li, pre:not(.mermaid), .formula, .callout', tabContent).forEach(node => {
        if (node.closest('.mcq-block')) return;
        const code = node.matches('pre, code, .code-label');
        addSearchEntry({ type: code ? 'Code' : /numerical|math|formula|cidr|subnet|magic/i.test(subtopic) ? 'Numerical' : 'Theory', topic: sectionName, title: subtopic, node, sectionId: section.id, code });
      });
    });
    if (!section.querySelector('.tab-content')) {
      $$('.section-body h3, .section-body h4, .section-body p, .section-body li, .section-body pre:not(.mermaid), .section-body .formula, .section-body .callout', section).forEach(node => {
        if (node.closest('.mcq-block')) return;
        addSearchEntry({ type: section.id === 'numericals' ? 'Numerical' : 'Theory', topic: sectionName, title: sectionName, node, sectionId: section.id });
      });
    }
  });
  $$('.numerical-topic, #numericals .section-body').forEach(group => {
    $$('h3, h4, p, li, pre, .formula, .callout', group).forEach(node => addSearchEntry({ type: 'Numerical', topic: group.dataset.topic || 'Numericals', title: $('.numerical-topic h3', group)?.textContent || 'Numerical practice', node, numeric: true }));
  });
  let searchResults = [];
  let activeResult = -1;
  const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const escapeHtml = text => String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const highlightText = (text, terms) => {
    let safe = escapeHtml(text);
    terms.forEach(term => { safe = safe.replace(new RegExp(`(${escapeRegExp(escapeHtml(term))})`, 'gi'), '<mark>$1</mark>'); });
    return safe;
  };
  const paintResults = (query, terms) => {
    dropdown.replaceChildren();
    if (!query) { dropdown.hidden = true; if (searchCount) searchCount.textContent = ''; return; }
    if (!searchResults.length) {
      const empty = document.createElement('div'); empty.className = 'search-empty'; empty.textContent = 'No results'; dropdown.appendChild(empty); dropdown.hidden = false; placeSearchDropdown(); if (searchCount) searchCount.textContent = 'No results'; return;
    }
    searchResults.forEach((entry, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'search-result'; button.setAttribute('role', 'option'); button.setAttribute('aria-selected', String(index === activeResult));
      const at = Math.max(0, entry.folded.indexOf(terms[0]));
      const start = Math.max(0, at - 45);
      let snippet = entry.text.slice(start, start + 150);
      if (start) snippet = `…${snippet}`;
      if (start + 150 < entry.text.length) snippet += '…';
      button.innerHTML = `<small>${escapeHtml(entry.type)} · ${escapeHtml(entry.topic)}</small><b>${highlightText(entry.title.slice(0, 110), terms)}</b><span class="snippet">${highlightText(snippet, terms)}</span>`;
      button.addEventListener('click', () => openSearchResult(entry));
      dropdown.appendChild(button);
    });
    dropdown.hidden = false;
    placeSearchDropdown();
    if (searchCount) searchCount.textContent = `${searchResults.length} results`;
  };
  const runSearch = () => {
    const query = input?.value.trim().toLocaleLowerCase() || '';
    if (query.length < 2) { searchResults = []; paintResults('', []); return; }
    const terms = query.split(/\s+/).filter(Boolean);
    searchResults = searchIndex.filter(entry => terms.every(term => entry.folded.includes(term))).slice(0, 30);
    activeResult = searchResults.length ? 0 : -1;
    paintResults(query, terms);
  };
  const flash = node => {
    if (!node) return;
    node.classList.add('flash-target');
    setTimeout(() => node.classList.remove('flash-target'), 1800);
  };
  function openSearchResult(entry) {
    dropdown.hidden = true;
    if (entry.practice) {
      openPractice('quizzes', true);
      setFilters(entry.source, entry.subtopic);
      requestAnimationFrame(() => {
        const clone = $$('.mcq-clone', mcqHost).find(item => mcqKey(item) === entry.key);
        if (clone) { clone.scrollIntoView({ block: 'center', behavior: 'smooth' }); flash(clone); }
      });
      return;
    }
    if (entry.numeric) {
      openPractice('numericals', true);
      requestAnimationFrame(() => { entry.node.scrollIntoView({ block: 'center', behavior: 'smooth' }); flash(entry.node); });
      return;
    }
    const target = entry.node;
    openSection(entry.sectionId, true, target);
    if (entry.code) {
      requestAnimationFrame(() => {
        const section = document.getElementById(entry.sectionId);
        $('.view-tab:nth-child(2)', section)?.click();
        requestAnimationFrame(() => {
          const codeTarget = $$('.lecture-code-view pre', section).find(pre => pre.textContent.trim() === target.textContent.trim()) || target;
          codeTarget.scrollIntoView({ block: 'center', behavior: 'smooth' }); flash(codeTarget);
        });
      });
    } else {
      requestAnimationFrame(() => { target.scrollIntoView({ block: 'center', behavior: 'smooth' }); flash(target); });
    }
  }
  input?.addEventListener('input', runSearch);
  input?.addEventListener('keydown', event => {
    if (event.key === 'Escape') { dropdown.hidden = true; searchResults = []; return; }
    if (dropdown.hidden || !searchResults.length) return;
    if (event.key === 'ArrowDown') { event.preventDefault(); activeResult = Math.min(activeResult + 1, searchResults.length - 1); paintResults(input.value.trim(), input.value.trim().toLowerCase().split(/\s+/)); }
    if (event.key === 'ArrowUp') { event.preventDefault(); activeResult = Math.max(activeResult - 1, 0); paintResults(input.value.trim(), input.value.trim().toLowerCase().split(/\s+/)); }
    if (event.key === 'Enter' && activeResult >= 0) { event.preventDefault(); openSearchResult(searchResults[activeResult]); }
  });
  document.addEventListener('click', event => { if (!event.target.closest('.search-bar')) dropdown.hidden = true; });

  // Show one selected notes section by default; hash links open their exact section.
  const initialHash = decodeURIComponent(location.hash.slice(1));
  if (initialHash.startsWith('practice-')) openPractice(initialHash.endsWith('numericals') ? 'numericals' : 'quizzes');
  else openSection(notesSections.some(section => section.id === initialHash) ? initialHash : 'lec1');
  setStickyHeight();
})();
