# Project Status

## Active Work
- **Bug Fixes (Completed)**:
  - **Lightning Visuals**: Fixed missing `renderLightnings` implementation. Lightning now renders with a jagged, glowing effect.
  - **Weapon Mapping**: Fixed `createWeapon` factory to correctly handle 'kunai' weapon ID.
  - **UI Scroll**: Fixed `InventoryModal` overflow issue.

## Recent Activity
- **Crate System (Completed)**:
  - **Enemy Definition**: Implemented `crate` as a special Enemy type with 0 movement and 0.1 HP.
  - **Priority Targeting**: Auto-aim now prioritizes crates above all else for efficient farming.
  - **Safety**: Players can now collide with crates without taking damage.
  - **Loot**: Crates now have a 5% spawn rate and guaranteed drops (Gold, Potion, Magnet).
- **Visual Improvements**:
  - **Melee System**: Implemented `melee` projectile behavior for Katana.
  - **Dynamic Weapon Rendering**: Character now visually holds the equipped weapon.
  - **Procedural Weapon Assets**: Added `generateHandheldWeapon` logic.
- **Equipment System**: 
  - Refactored `KatanaWeapon` to use the new melee system.
  - Implemented `InventoryModal` with rarity borders and stat comparison.

## Next Steps
- [ ] Add more sound variations (Enemy Death, Boss Warning).
- [ ] Create visual particle effects for specific weapons.
- [ ] Polish Boss fight mechanics with phases.
- [ ] Add "Refund" feature to Shop (optional).
