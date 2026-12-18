/* ==========================================================================
   choiho.com — i18n dictionary
   - Korean is the source language and lives in index.html (good for SEO).
     main.js captures the Korean text from the DOM on load, so only keys used
     by JavaScript alone (aria labels that change at runtime) appear under ko.
   - English below is a DRAFT translation. Review before publishing.
   - Values may contain the same inline HTML as the Korean source (<br>, spans).
   - Add a key: put data-i18n="key" (text/HTML) or
     data-i18n-attr="aria-label:key" (attribute) on the element, then add
     the English value here. Keys missing in a language fall back to Korean.
   ========================================================================== */
window.CH_I18N = {
  ko: {
    'theme.toLight': '라이트 모드로 전환',
    'theme.toDark': '다크 모드로 전환',
    'nav.open': '메뉴 열기',
    'nav.close': '메뉴 닫기'
  },
  en: {
    'theme.toLight': 'Switch to light mode',
    'theme.toDark': 'Switch to dark mode',
    'nav.open': 'Open menu',
    'nav.close': 'Close menu',
    'nav.label': 'Main menu',
    'nav.footer': 'Footer menu',
    'lang.label': 'Choose language',
    'a11y.skip': 'Skip to content',

    'hero.message': 'Faith sets the direction.<br>Technology opens the way.',
    'hero.artAlt': 'A study window at dawn; its frame forms a cross',
    'hero.caption': 'FIG. 01 — THE STUDY, FIRST LIGHT',
    'hero.cta': 'See the featured project',
    'hero.secondary': 'About me',
    'value.faith.kr': 'Faith',
    'value.tech.kr': 'Technology',
    'value.creation.kr': 'Creation',

    'now.1': 'LucaBible for Android in closed testing',
    'now.2': 'PrintFarmStudio redesign in progress',
    'now.3': 'Writing the book <i>A Nation Risen from the Ashes</i>',

    'about.title': 'A maker,<br>and a record keeper.',
    'about.lead': 'Seven years running servers and networks in a data center taught me how to keep systems from going down.',
    'about.p1': 'Today I build apps and automation systems with AI and vibe coding, and I write about history, economics and faith. At my one-person studio, Changjo Lab, I make physical products on a 3D printer.',
    'about.p2': 'The fields differ, but the starting point is the same: first ask what it is for, then see it through.',
    'pillar.faith.tag': 'I · FAITH',
    'pillar.faith': 'The standard that sets the direction of all my work. It carries into Bible translation and Scripture content.',
    'pillar.tech.tag': 'II · TECHNOLOGY',
    'pillar.tech': 'AI, automation and app development. I design systems one person can carry through to the end.',
    'pillar.creation.tag': 'III · CREATION',
    'pillar.creation': 'Writing, music, video and 3D printing. Turning ideas into things you can hold.',
    'fact.background': '7 years of data-center server and network operations',
    'fact.studio': 'Changjo Lab · Bucheon',
    'fact.release': 'LucaBible for iOS · November 2026',

    'feature.slogan': 'Read the Word.<br>Discern the truth.',
    'feature.desc': 'A global Bible platform for reading, searching and reading through Scripture across languages and translations in one place. The default Korean translation will be the Revised New Korean Version (개역개정). Daily devotions will also be offered through the LucaBible web and app.',
    'fx.read.t': 'Read',
    'fx.read': 'Read translations side by side and compare them',
    'fx.search.t': 'Search',
    'fx.search': 'Find any word or passage across the whole Bible',
    'fx.plan.t': 'Read through',
    'fx.plan': 'Keep reading every day with a reading plan',
    'spec.kdefault': 'Korean',
    'spec.kdefault.v': 'Revised New Korean Version (개역개정)',
    'spec.kdefault.n': 'Planned for January 2027, after a license agreement with the Korean Bible Society',
    'spec.own': 'In-house',
    'spec.own.v': 'Luca Modern Translation (루카현대어역)',
    'spec.own.n': 'A modern Korean translation made in-house from the BSB',
    'spec.more': 'Also',
    'spec.more.v': 'Korean Revised Version (개역한글) · BSB',
    'spec.daily': 'Daily devotions',
    'spec.daily.v': 'Planned for the LucaBible web and app',
    'spec.ios': 'Released on the App Store',
    'spec.web': 'Web',
    'spec.web.v': 'lucabible.app — live',
    'spec.android': 'Closed testing in progress',
    'feature.appstore': 'View on the App Store',

    'projects.title': 'Built by hand,<br>still running.',
    'projects.desc': 'Web tools, physical products, a music platform and a book — projects I plan, build and run on my own.',
    'projects.all': 'All projects',
    'p1.desc': 'A free calculator site for 3D-printing workshops: cost and quotes, output and lead times, and filament, in Korean and English. At Changjo Lab I produce aquarium filters and keychains on Bambu Lab printers and sell them on Naver Smart Store and Coupang.',
    'p1.imgAlt': 'Print Farm Studio banner — Print Smarter. Build Better.',
    'p1.tag1': 'Calculators',
    'p1.tag3': 'Smart Store',
    'p2.desc': 'A platform for worship songs and music composed with AI. Formerly Luca Music.',
    'p3.desc': 'A reading log that helps you finish books and put what you read into your own words.',
    'p5.cat': 'BOOK · IN PROGRESS',
    'p5.coverAlt': 'Draft cover of A Nation Risen from the Ashes',
    'p5.title': 'A Nation Risen from the Ashes',
    'p5.desc': 'A book recording how Korea rose again from the ashes.<span class="ch-hide-m"> Published chapter by chapter on the way to a single volume.</span>',

    'writing.title': 'Recording the Word<br>and history.',
    'writing.desc': 'I write about history, economics and faith — from daily devotions to a full book, aiming for records that last.',
    'writing.blog': 'Luca Log blog',
    'writing.medium': 'Medium · English Articles',
    'writing.series': 'WHERE I WRITE',
    'latest.title': 'Why did poor parents send their children to school?',
    'latest.excerpt': 'Part 4 of <i>A Nation Risen from the Ashes</i> (in Korean): the sacrifice of the postwar generation, compulsory education, and the teachers and foreign aid that widened schooling.',
    'guide.label': 'GUIDE — Startup field guide (in Korean)',
    'guide.back': 'Back to Writing',
    'guide.toc': 'Guide contents',
    'guide.navLabel': 'Guide navigation',
    'row.guide': 'Field guide to starting a one-person manufacturing and e-commerce business',
    'row.book': 'A Nation Risen from the Ashes',
    'row.book.src': 'Book series',
    'row.essay': 'Faith essays',
    'row.essay.src': 'Luca Log',

    'creative.title': 'Stories told<br>in sound and video.',
    'music.desc': 'Worship songs and music composed and arranged with AI tools, carrying the message of Scripture in melody.',
    'music.play': 'Play LucaWave',
    'music.gallery': 'Song gallery',
    'ch.thumb': 'Channel thumbnail',
    'ch.1': 'Luca Studio',
    'ch.1.d': 'AI · vibe coding · automation',
    'ch.2': 'A Day with Kkondae Ho',
    'ch.2.d': 'Keep your convictions; never stop learning.',
    'ch.3': 'LUCA BIBLE',
    'ch.3.d': 'Devotions and Bible stories',
    'ch.2.img': 'A Day with Kkondae Ho YouTube channel banner',
    'ch.3.img': 'LUCA BIBLE YouTube channel banner',

    'contact.title': 'Have something to build together?<br>I’d like to hear it.',
    'footer.privacy': 'Privacy Policy',
    'social.blog': 'Luca Log',
    'social.medium': 'Medium · English Articles',
    'social.gumroad': 'Gumroad store'
  }
};
