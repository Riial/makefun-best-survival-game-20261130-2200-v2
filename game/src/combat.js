// Combat and harm: readable hits, knockback, dodge timing, and honest lose causes.
import { clamp } from './utils.js';
import { floater, ring, setBanner } from './world.js';

export function damagePlayer(state, amount, cause) {
  const p = state.player;
  if (state.mode !== 'play' || p.dodgeTime > 0) return false;
  p.health = clamp(p.health - amount, 0, 100); p.hurtTime = 0.45;
  floater(state, p.x, p.y - 155, `-${Math.round(amount)} HEALTH`, '#ff6b6b', 22);
  ring(state, p.x, p.y - 45, '#ff6b6b'); state.events.push('hit');
  if (p.health <= 0) lose(state, cause);
  return true;
}
export function lose(state, cause) {
  if (state.mode !== 'play') return;
  state.mode = 'lose'; state.cause = cause; state.player.dead = true;
  setBanner(state, `LOST — ${cause.toUpperCase()}`, 8); state.events.push('lose');
}
export function attack(state) {
  const p = state.player;
  if (p.attackCd > 0 || state.mode !== 'play') return false;
  p.attackCd = state.inv.spear ? 0.42 : 0.62; p.attackTime = 0.24; p.pose = 'spear';
  const range = state.inv.spear ? 118 : 72;
  const damage = state.inv.spear ? 36 : 14;
  let hit = false;
  for (const wolf of state.wolves) {
    const dx = wolf.x - p.x;
    if (Math.sign(dx || p.dir) === p.dir && Math.abs(dx) < range && Math.abs(wolf.y - p.y) < 70) {
      wolf.hp -= damage; wolf.vx = p.dir * 260; wolf.stun = 0.45; hit = true;
      floater(state, wolf.x, wolf.y - 95, `-${damage}`, '#ffd166', 21); ring(state, wolf.x, wolf.y - 35, '#ffd166');
      if (wolf.hp <= 0 && !wolf.fleeing) { wolf.fleeing = true; state.stats.driven += 1; floater(state, wolf.x, wolf.y - 125, 'DRIVEN OFF', '#8ce99a', 20); }
    }
  }
  const bear = state.bear;
  if (bear && Math.abs(bear.x - p.x) < range + 50 && Math.abs(bear.y - p.y) < 90) {
    bear.hp -= damage; bear.stun = bear.state === 'telegraph' ? 1.5 : 0.5; hit = true;
    floater(state, bear.x, bear.y - 150, bear.state === 'telegraph' ? 'CHARGE INTERRUPTED' : `-${damage}`, '#ffd166', 21);
    ring(state, bear.x, bear.y - 60, '#ffd166');
    if (bear.hp <= 0) { state.stats.driven += 1; state.bear = null; setBanner(state, 'BEAR DRIVEN OFF', 4); }
  }
  state.events.push(hit ? 'hit' : 'swing');
  return hit;
}
export function dodge(state) {
  const p = state.player;
  if (p.dodgeCd > 0 || p.stamina < 14 || state.mode !== 'play') return false;
  p.dodgeTime = 0.32; p.dodgeCd = 0.75; p.stamina -= 14; p.x += p.dir * 54;
  ring(state, p.x, p.y - 35, '#a5d8ff'); state.events.push('dodge'); return true;
}
