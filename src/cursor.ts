export interface Cursor {
  element: HTMLElement;
  width: number;
  height: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function createCursor(
  app: HTMLElement,
  containerWidth: number,
  containerHeight: number,
  speed = 4
): Cursor {
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.5 3.5L19.5 12L12 14L9 21.5L5.5 3.5Z" fill="#FF6B6B" stroke="white" stroke-width="2" stroke-linejoin="round"/>
    </svg>
    <span class="cursor-nickname">${getRandomNickname()}</span>
  `;

  const vx = (Math.random() - 0.5) * speed;
  const vy = (Math.random() - 0.5) * speed;
  const x = randomInt(300, containerWidth - 300);
  const y = randomInt(300, containerHeight - 300);

  cursor.style.left = `0px`;
  cursor.style.top = `0px`;

  cursor.style.transform = `translate(${x}px, ${y}px)`;

  app.appendChild(cursor);

  const rect = cursor.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;

  return {
    element: cursor,
    x,
    y,
    width,
    height,
    vx,
    vy,
  };
}

function getRandomNickname(): string {
  const randomNicknames = [
    "CodingNinja",
    "PixelWizard",
    "ByteMaster",
    "DevGuru",
    "CodeWarrior",
    "TechSage",
    "DataDragon",
    "AlgoKnight",
    "BugSlayer",
    "SyntaxSensei",
    "CloudCaptain",
    "LoopLegend",
    "StackSorcerer",
    "GitGhost",
    "MergeMonk",
  ];
  return randomNicknames[Math.floor(Math.random() * randomNicknames.length)];
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
