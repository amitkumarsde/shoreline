import { getScreen } from "@/lib/screen";

// One shared scroll loop: one listener, one frame, all reads first and all style writes second.

/** Reads layout (the screen's box is measured once per frame); may return a function that writes styles. */
export type FrameTask = (screen: DOMRect) => undefined | (() => void);

const tasks = new Set<FrameTask>();
let frame = 0;
let bound = false;

function run() {
  frame = 0;
  const screen = getScreen();
  if (!screen || !tasks.size) return;
  const box = screen.getBoundingClientRect();
  const writes: (() => void)[] = [];
  for (const task of tasks) {
    const write = task(box);
    if (write) writes.push(write);
  }
  for (const write of writes) write();
}

/** Runs every task on the next frame. */
export function requestScrollFrame() {
  if (!frame) frame = requestAnimationFrame(run);
}

/** Calls `task` on every scroll and resize frame. Returns the unsubscribe function. */
export function onScrollFrame(task: FrameTask) {
  tasks.add(task);
  if (!bound) {
    const screen = getScreen();
    if (screen) {
      screen.addEventListener("scroll", requestScrollFrame, { passive: true });
      window.addEventListener("resize", requestScrollFrame);
      bound = true;
    }
  }
  requestScrollFrame();
  return () => {
    tasks.delete(task);
  };
}
