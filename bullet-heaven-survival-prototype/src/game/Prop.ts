import { Vector2, PropType } from './types';
import { AssetGenerator } from './AssetGenerator';

export class Prop {
  public position: Vector2 = { x: 0, y: 0 };
  public active: boolean = false;
  public radius: number = 20;
  public type: PropType = 'crate';
  public hp: number = 3;
  public hitFlashTimer: number = 0;
  
  public spawn(x: number, y: number) {
      this.position = { x, y };
      this.active = true;
      this.hp = 3; // Crates take 3 hits
      this.hitFlashTimer = 0;
      this.type = 'crate';
  }

  public takeDamage(amount: number): boolean {
      this.hp -= amount;
      this.hitFlashTimer = 0.1;
      if (this.hp <= 0) {
          this.active = false;
          return true; // Destroyed
      }
      return false;
  }

  public update(dt: number) {
      if (this.hitFlashTimer > 0) this.hitFlashTimer -= dt;
  }

  public draw(ctx: CanvasRenderingContext2D, screenCenter: Vector2, playerPos: Vector2) {
      if (!this.active) return;
      
      const screenX = (this.position.x - playerPos.x) + screenCenter.x;
      const screenY = (this.position.y - playerPos.y) + screenCenter.y;
      
      const size = 40;
      if (screenX < -size || screenX > ctx.canvas.width + size || screenY < -size || screenY > ctx.canvas.height + size) return;

      const sprite = AssetGenerator.getInstance().sprites['crate'];
      
      if (sprite) {
          // Shadow
          ctx.save();
          ctx.translate(screenX, screenY + 15);
          ctx.scale(1, 0.4);
          ctx.fillStyle = 'rgba(0,0,0,0.3)';
          ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI*2); ctx.fill();
          ctx.restore();

          // Sprite
          ctx.drawImage(sprite, screenX - size/2, screenY - size/2, size, size);
          
          if (this.hitFlashTimer > 0) {
              ctx.save();
              ctx.translate(screenX - size/2, screenY - size/2);
              ctx.globalCompositeOperation = 'source-atop';
              ctx.fillStyle = 'white';
              ctx.globalAlpha = 0.7;
              ctx.fillRect(0, 0, size, size);
              ctx.restore();
          }
      } else {
          ctx.fillStyle = '#854d0e';
          ctx.fillRect(screenX - 15, screenY - 15, 30, 30);
      }
  }
}
