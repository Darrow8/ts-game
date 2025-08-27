import { drawBackground, hud } from "./canvas";
import { Timer } from "./timer";
import { keys } from "./input";
import { randomInRange } from "./utils";
import { circlesOverlap } from "./utils-2";
import { Player } from "./entities/player";
import { Bullet } from "./entities/bullet";
import { Enemy } from "./entities/enemy";
import { Powerup } from "./entities/powerup";
import { formatLeaderboard, submitScore, loadLeaderboard } from "./leaderboard";

let player: Player;
let bullets: Bullet[] = [];
let enemies: Enemy[] = [];
let timer = new Timer();
let score = 0;
let isAlive = true;
let spawnTimerSeconds = 0;
let difficulty = 1; // starts easy
let powerups: Powerup[] = [];
let powerupTimerSeconds = 8; // spawn the first after some seconds

function reset(): void {
  player = new Player();
  player.onFire = (b: Bullet) => bullets.push(b);
  player.speedMultiplier = 1;

  bullets = [];
  enemies = [];
  powerups = [];
  score = 0;
  isAlive = true;
  spawnTimerSeconds = 0;
  difficulty = 1;
  powerupTimerSeconds = 8;
}

function spawnEnemy(): void {
  enemies.push(new Enemy(difficulty));
}

function spawnBurst(): void {
  const count = Math.floor(2 + Math.random() * Math.min(4, 1 + difficulty));
  for (let i = 0; i < count; i++) spawnEnemy();
}

function update(deltaSeconds: number): void {
  if (!isAlive) {
    if (keys.has("r")) reset();
    return;
  }

  // Scale difficulty over time: faster than before
  difficulty += deltaSeconds * 0.08; // ramps up reasonably
  player.speedMultiplier = 1 + 0.06 * (difficulty - 1);

  player.update(deltaSeconds);
  bullets.forEach(b => b.update(deltaSeconds));
  enemies.forEach(e => e.update(deltaSeconds));
  powerups.forEach(p => p.update(deltaSeconds));

  // Spawning logic: interval shrinks and bursts appear occasionally
  spawnTimerSeconds -= deltaSeconds;
  const baseInterval = Math.max(0.12, 0.9 / difficulty);
  if (spawnTimerSeconds <= 0) {
    spawnEnemy();
    spawnTimerSeconds = baseInterval;
    const burstChance = Math.min(0.35, 0.06 * difficulty);
    if (Math.random() < burstChance) spawnBurst();
  }

  // powerup spawn cadence accelerates slightly over time
  powerupTimerSeconds -= deltaSeconds;
  const nextPowerupInterval = Math.max(5, 10 - difficulty * 1.2);
  if (powerupTimerSeconds <= 0) {
    powerups.push(new Powerup());
    powerupTimerSeconds = nextPowerupInterval + randomInRange(0, 4);
  }

  // collisions: bullets vs enemies
  for (const b of bullets) {
    if (!b.alive) continue;
    for (const e of enemies) {
      if (!e.alive) continue;
      if (circlesOverlap(b, e)) {
        b.alive = false;
        e.alive = false;
        score += 10;
        break;
      }
    }
  }

  // player vs enemies
  for (const e of enemies) {
    if (e.alive && circlesOverlap(player, e)) {
      if (player.shieldTimer > 0) {
        // consume shield and destroy enemy
        player.shieldTimer = 0;
        e.alive = false;
      } else {
        isAlive = false;
      }
      break;
    }
  }

  // player vs powerups
  for (const p of powerups) {
    if (p.alive && circlesOverlap(player, p)) {
      p.alive = false;
      player.applyPowerup(p.kind);
      // bonus points for pickup
      score += 3;
    }
  }

  // cleanup
  bullets = bullets.filter(b => b.alive);
  enemies = enemies.filter(e => e.alive);
  powerups = powerups.filter(p => p.alive);
}

function draw(): void {
  drawBackground();
  player.draw();
  bullets.forEach(b => b.draw());
  enemies.forEach(e => e.draw());
  powerups.forEach(p => p.draw());

  const board = formatLeaderboard(loadLeaderboard());
  hud.textContent = isAlive
    ? `Score: ${score}  •  Difficulty: ${difficulty.toFixed(2)}  •  ${board}`
    : `💥 Game Over — Score: ${score}  |  Press R to Restart  •  ${board}`;
}

export function startGame(): void {
  reset();
  function loop() {
    timer.update();
    update(timer.deltaSeconds);
    draw();
    if (!isAlive) {
      // on death: submit score once and then continue animating HUD
      submitScore(score);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}


