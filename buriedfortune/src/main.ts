import '@fontsource/rye';
import '@fontsource-variable/rokkitt';
import './ui/style.css';
import { Game } from './game/Game';

const canvas = document.querySelector<HTMLCanvasElement>('#world')!, ui = document.querySelector<HTMLElement>('#ui')!;
try {
  const game = new Game(canvas, ui);
  if (import.meta.env.DEV) (window as unknown as { game: Game }).game = game;
} catch (e) {
  console.error(e);
  ui.innerHTML = '<div class="fatal"><h1>Buried Fortune</h1><p>The game could not start. It needs a browser with WebGL 2 and hardware acceleration switched on.</p></div>';
}
