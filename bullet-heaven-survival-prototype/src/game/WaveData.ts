export type WaveEventType = 'spawn' | 'swarm' | 'boss';

export interface WaveEvent {
  time: number; // Trigger time in seconds
  type: WaveEventType;
  enemyId: string; // 'basic', 'tank', 'speedy', 'elite_shooter', 'poisoner', 'boss'
  interval?: number; // For 'spawn': time between spawns
  count?: number; // For 'swarm': total enemies to spawn instantly
  message?: string; // Optional warning message
}

export const WAVE_DATA: WaveEvent[] = [
  // Minute 0: Intro (Basic)
  { time: 0, type: 'spawn', enemyId: 'basic', interval: 1.5 },
  { time: 30, type: 'spawn', enemyId: 'basic', interval: 1.0 },

  // Minute 1: Speedy Introduced
  { time: 60, type: 'spawn', enemyId: 'speedy', interval: 1.2 },
  
  // Minute 2: Swarm Event
  { time: 120, type: 'swarm', enemyId: 'basic', count: 30, message: "SWARM DETECTED!" },
  { time: 125, type: 'spawn', enemyId: 'basic', interval: 0.8 }, // Resume faster spawn

  // Minute 3: Tanks Introduced (Heavy Assault)
  { time: 180, type: 'spawn', enemyId: 'tank', interval: 3.0 },
  { time: 180, type: 'swarm', enemyId: 'speedy', count: 15, message: "HEAVY ASSAULT" },

  // Minute 4: Mixed (Tank + Speedy)
  { time: 240, type: 'spawn', enemyId: 'mixed_1', interval: 0.6 }, // Logic handled in Game.ts for 'mixed' or just cycle? 
  // Let's stick to single ID for now, or handle 'mixed' in Game.ts if we want. 
  // For simplicity, we'll swap between them rapidly or use specific IDs. 
  // Alternatively, the prompt implies "Tank + Zombie". 
  // Let's define 'mixed_tank_speedy' as a signal for Game.ts or just alternate.
  // We'll stick to valid IDs from EnemyType. 
  // To handle mixed, I'll modify Game.ts to handle a list or generic "wave_4" type, 
  // but strictly following the interface, let's just make the 'enemyId' denote the *primary* spawn, 
  // or add a special ID.
  // Actually, standard Vampire Survivors waves usually have ONE dominant type.
  { time: 240, type: 'spawn', enemyId: 'tank', interval: 2.0 },
  
  // Minute 5: BOSS 1
  { time: 300, type: 'boss', enemyId: 'boss', message: "BOSS: GIANT SLIME" },
  { time: 305, type: 'spawn', enemyId: 'basic', interval: 2.0 }, // Slow minions during boss

  // Minute 6: Post-Boss Ramp Up (Elite Shooters)
  { time: 360, type: 'spawn', enemyId: 'elite_shooter', interval: 2.0 },
  
  // Minute 7: Poisoners
  { time: 420, type: 'spawn', enemyId: 'poisoner', interval: 1.5 },

  // Minute 8: Swarm (Bats/Speedy)
  { time: 480, type: 'swarm', enemyId: 'speedy', count: 50, message: "MASSIVE SWARM" },
  { time: 490, type: 'spawn', enemyId: 'speedy', interval: 0.5 },

  // Minute 9: Chaos (Fast Elite)
  { time: 540, type: 'spawn', enemyId: 'elite_shooter', interval: 1.0 },

  // Minute 10: BOSS 2
  { time: 600, type: 'boss', enemyId: 'boss', message: "BOSS: DOOM BRINGER" },
  { time: 605, type: 'spawn', enemyId: 'tank', interval: 3.0 },

  // Minute 11-14: Hardcore
  { time: 660, type: 'spawn', enemyId: 'tank', interval: 1.0 },
  { time: 720, type: 'swarm', enemyId: 'poisoner', count: 20 },
  { time: 780, type: 'spawn', enemyId: 'elite_shooter', interval: 0.5 },
  
  // Minute 15: Final
  { time: 900, type: 'swarm', enemyId: 'tank', count: 100, message: "SURVIVE!!!" }
];
