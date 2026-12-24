// The words, shared by every design.
window.SITE = {
  name: 'Liam Neville',
  about: 'I’m a software engineer. I build AI agents, and the tools and infrastructure that keep them honest.',
  work: [
    ['Sift', '2026 to now', 'Agents for hardware telemetry', 'https://www.siftstack.com'],
    ['GitHub', '2022 to 2026', 'Copilot, Actions and runners', 'https://github.com'],
    ['QuantumScape', '2019 to 2021', 'Software for a battery lab', 'https://www.quantumscape.com'],
  ],
  projects: [
    ['Splitski', '2025', 'Split the bill, keep the friends', 'https://apps.apple.com/us/app/splitski/id6742790159'],
    ['Guess Who', '2024', 'The board game, online, with generated faces', 'https://guess-who-ai.vercel.app'],
    ['Break Even', '2017', 'Blackjack that teaches you the odds', 'https://break-even.vercel.app'],
  ],
  links: [
    ['GitHub', 'https://github.com/lineville'],
    ['LinkedIn', 'https://www.linkedin.com/in/liam-neville/'],
    ['liamgneville@gmail.com', 'mailto:liamgneville@gmail.com'],
  ],
};
window.ext = u => u.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
window.rows = a => a.map(([n, w, d, u]) => `<li><a href="${u}"${ext(u)}><b>${n}</b><span>${d}</span><i>${w}</i></a></li>`).join('');
