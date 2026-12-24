// Every word that more than one page uses lives here. Edit this file, not the pages.
window.SITE = {
  name: 'Liam Neville',
  bio: 'Software engineer at Sift, where I build AI agents that help hardware engineers work out why a machine did what it did. Before that: GitHub, and a battery company. Outside of that: a lot of tennis.',
  links: [
    { label: 'GitHub', url: 'https://github.com/lineville', text: 'github.com/lineville' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/liam-neville/', text: 'linkedin.com/in/liam-neville' },
    { label: 'Email', url: 'mailto:liamgneville@gmail.com', text: 'liamgneville@gmail.com' },
  ],
  work: [
    {
      id: 'sift', name: 'Sift', role: 'Software Engineer', from: 2026.5, to: null, when: 'July 2026 to now',
      url: 'https://www.siftstack.com',
      short: 'Agents that read telemetry.',
      long: 'Rockets, robots and autonomous vehicles produce far more sensor data than anyone can read. I build the agents that help hardware engineers chase down anomalies in it.',
      bits: [
        'I work on Sift’s MCP server, so agents and customers’ own tools can query assets, runs, channels and telemetry directly.',
        'A lot of the job is the unglamorous half of agents: sandboxed code execution, memory, guardrails and knowing what the thing actually did.',
        'I build the evals that measure quality, latency, cost and failure modes across frontier models.',
      ],
    },
    {
      id: 'github', name: 'GitHub', role: 'Software Engineer III', from: 2022, to: 2026.5, when: 'January 2022 to July 2026',
      url: 'https://github.com',
      short: 'Copilot for support, and a lot of CI.',
      long: 'Four and a half years on developer tools, from CI migrations to a version of Copilot that walks new enterprise admins through setup.',
      bits: [
        'I designed and built GitHub Copilot for Customer Success, which guides new Enterprise administrators through onboarding.',
        'I wrote the forecast command in GitHub Actions Importer. It estimates your Actions usage before you migrate.',
        'I shipped customer-requested features for Elastic Machines, which scales VM-based self-hosted runners.',
      ],
    },
    {
      id: 'quantumscape', name: 'QuantumScape', role: 'Software Engineer', from: 2019.45, to: 2021.99, when: 'June 2019 to December 2021',
      url: 'https://www.quantumscape.com',
      short: 'Software for a battery lab.',
      long: 'Web apps for the people inventing a better battery, including interfaces driven entirely by barcode scanner.',
      bits: [
        'I built the notification system that scheduled maintenance for hundreds of lab tools.',
        'I led the move from an ASP.NET monolith to containerized gRPC services with a new front end.',
        'I made dozens of lab interfaces, many of them worked by barcode scanner.',
      ],
    },
  ],
  school: { name: 'Vassar College', when: '2015 to 2019', long: 'Computer science, with a math minor. I also coached other students through their CS labs, and spent the summer of 2018 at Fullstack Academy in New York learning to build for the web.' },
  projects: [
    {
      id: 'splitski', name: 'Splitski', year: 2025, at: 2025.48, kind: 'iOS app', img: 'splitski.webp', alt: 'Splitski artwork: a raccoon in ski goggles beside a restaurant receipt',
      long: 'Split a tab without ruining a friendship. Scan the receipt, tap who had what, settle up in Venmo. It’s free, and the mascot is a raccoon in ski goggles.',
      links: [['splitski.dev', 'https://splitski.dev'], ['App Store', 'https://apps.apple.com/us/app/splitski/id6742790159']],
    },
    {
      id: 'shadow', name: 'Shadow Swing', year: 2026, at: 2026.77, kind: 'Browser game', img: 'shadow-swing.webp', alt: 'Shadow Swing: a player seen from behind the baseline of a blue tennis court',
      long: 'Tennis you play by actually swinging at your webcam. The game times your swing against the ball and works out direction, speed and spin. There are no keyboard controls.',
      links: [['Play it', 'https://tennis-swing-game.shadow-swing.workers.dev']],
    },
    {
      id: 'guess', name: 'Guess Who', year: 2024, at: 2024.1, kind: 'Multiplayer game', img: 'guess-who.webp', alt: 'A Guess Who board of 24 cartoon characters with a chat panel',
      long: 'The board game, online with a friend, with AI-generated characters and an assistant that suggests your next question.',
      links: [['Play it', 'https://guess-who-ai.vercel.app'], ['Code', 'https://github.com/lineville/guess-who']],
    },
    {
      id: 'tennis-cli', name: 'Tennis in the terminal', year: 2023, at: 2022.95, kind: 'Two command-line tools', img: 'usta-cli.webp', alt: 'A terminal table of Northern California men’s 4.0 singles rankings',
      long: 'One checks USTA rankings, the other looks up UTR ratings and match history.',
      links: [['usta-cli', 'https://github.com/lineville/usta-cli'], ['utr-cli', 'https://github.com/lineville/utr-cli']],
    },
    {
      id: 'break-even', name: 'Break Even', year: 2017, at: 2017.98, kind: 'Card game', img: 'break-even.webp', alt: 'A blackjack hand with a hint that suggests staying',
      long: 'Blackjack with a card counter and basic-strategy hints, made for my late grandfather Don. It’s the oldest thing here.',
      links: [['Play it', 'https://break-even.vercel.app'], ['Code', 'https://github.com/lineville/blackjack']],
    },
  ],
  openSource: 'I wrote the self-hosted runner APIs in Octokit.net, GitHub’s .NET client, and added endpoints to Octocrab, the Rust one.',
  tennis: 'I play in USTA tournaments. The screenshot I use for my own rankings tool has me at no. 16 in Northern California men’s 4.0 singles. Naturally, that’s the one I picked.',
  hellos: ['Hello', 'Hola', 'Bonjour', 'Ciao', 'Hallo', 'Hej', 'Cześć', 'Olá', 'Merhaba', 'Xin chào', '你好', 'こんにちは', '안녕하세요', 'Привіт', 'Bună ziua', 'مرحبا'],
};
