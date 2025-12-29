import { createCursor, type Cursor } from "./cursor";

class App {
  private cursorCount = 100;
  private coursorSpeed = 8;
  private rootElement: HTMLElement;
  private cursors: Cursor[];

  constructor() {
    this.rootElement = document.querySelector("#app")!;
    this.cursors = Array(this.cursorCount)
      .fill(null)
      .map(() =>
        createCursor(
          this.rootElement,
          window.innerWidth,
          window.innerHeight,
          this.coursorSpeed
        )
      );
  }

  animate() {
    this.cursors.forEach((cursor) => {
      const rect = cursor.element.getBoundingClientRect();
      const currentX = rect.x;
      const currentY = rect.y;
      const width = rect.width;
      const height = rect.height;

      // 경계 체크 및 속도 반전
      if (
        currentX + cursor.vx <= 0 ||
        currentX + cursor.vx + width >= window.innerWidth
      ) {
        cursor.vx = -cursor.vx;
      }
      if (
        currentY + cursor.vy <= 0 ||
        currentY + cursor.vy + height >= window.innerHeight
      ) {
        cursor.vy = -cursor.vy;
      }

      const newX = currentX + cursor.vx;
      const newY = currentY + cursor.vy;

      cursor.element.style.left = `${newX}px`;
      cursor.element.style.top = `${newY}px`;
    });

    window.requestAnimationFrame(this.animate.bind(this));
  }

  run() {
    window.requestAnimationFrame(this.animate.bind(this));
  }
}

export default App;
