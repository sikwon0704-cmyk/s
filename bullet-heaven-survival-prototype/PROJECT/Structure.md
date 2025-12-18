# Project Structure

## Directories
- `src/game/`: Core game logic (Vanilla JS/TS).
  - `Game.ts`: Main game engine. Manages `GameState`, Loop, and now uses `WaveData` for spawning.
  - `WaveData.ts`: **New**. Defines the 15-minute level timeline (Spawns, Swarms, Bosses).
  - `InputManager.ts`: Handles Keyboard and Joystick inputs.
  - `ObjectPool.ts`: Generic object pooling system.
  - `Enemy.ts`: Enemy behavior. Includes "Enrage" logic for bosses.
  - `Projectile.ts`: Projectile behavior and rendering.
  - `types.ts`: Game interfaces, Enums, and Constants.
- `src/components/`: React UI components.
  - `VirtualJoystick.tsx`: On-screen control for mobile feel.
  - `LevelUpModal.tsx`: Upgrade selection overlay.
- `src/`: Root application files.

## Key Files
- `src/App.tsx`: Main React component. Handles UI Overlays and Game instance.
- `src/assets.json`: Asset references.

## Architecture Notes
- **Wave System**:
  - `Game.ts` reads `WaveData.ts` to determine spawn types and intervals.
  - Events include `spawn` (continuous), `swarm` (burst), and `boss`.
- **Game Loop**:
  - `update()`: Handles entity logic, physics, and wave processing.
  - `render()`: Applied global transforms like **Screen Shake**.
- **Difficulty Scaling**:
  - Exponential formula (`1.15 ^ minutes`) applied to enemy stats on spawn.
