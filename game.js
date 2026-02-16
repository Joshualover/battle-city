/**
 * Battle City - 坦克大战游戏引擎
 * 完整的面向对象游戏引擎实现
 */

// ==================== 配置常量 ====================

const CONFIG = {
  GAME_WIDTH: 800,
  GAME_HEIGHT: 600,
  FPS: 60,
  TILE_SIZE: 40,
  TANK_SIZE: 36,
  BULLET_SIZE: 6,
  MAX_ENEMIES: 4,
  PLAYER_LIVES: 3,
  ENEMY_SPAWN_INTERVAL: 3000,
};

// 方向枚举
const DIRECTION = {
  UP: 0,
  RIGHT: 1,
  DOWN: 2,
  LEFT: 3
};

// 地图元素类型
const TILE_TYPE = {
  EMPTY: 0,
  BRICK: 1,
  STEEL: 2,
  WATER: 3,
  BASE: 4
};

// ==================== 对象池管理器 ====================

class ObjectPool {
  constructor(createFn, resetFn, initialSize = 10) {
    this.createFn = createFn;
    this.resetFn = resetFn;
    this.pool = [];
    this.activeObjects = [];
    
    // 预创建对象
    for (let i = 0; i < initialSize; i++) {
      this.pool.push(createFn());
    }
  }

  get() {
    let obj = this.pool.pop() || this.createFn();
    this.activeObjects.push(obj);
    return obj;
  }

  release(obj) {
    const index = this.activeObjects.indexOf(obj);
    if (index > -1) {
      this.activeObjects.splice(index, 1);
      this.resetFn(obj);
      this.pool.push(obj);
    }
  }

  releaseAll() {
    while (this.activeObjects.length > 0) {
      this.release(this.activeObjects[0]);
    }
  }

  getActiveObjects() {
    return this.activeObjects;
  }
}

// ==================== 碰撞检测器 ====================

class Collision {
  static rectIntersect(r1, r2) {
    return !(r2.x > r1.x + r1.width ||
             r2.x + r2.width < r1.x ||
             r2.y > r1.y + r1.height ||
             r2.y + r2.height < r1.y);
  }

  static checkTankCollision(tank1, tank2) {
    return this.rectIntersect(
      { x: tank1.x, y: tank1.y, width: tank1.width, height: tank1.height },
      { x: tank2.x, y: tank2.y, width: tank2.width, height: tank2.height }
    );
  }

  static checkBulletTankCollision(bullet, tank) {
    return this.rectIntersect(
      { x: bullet.x, y: bullet.y, width: bullet.width, height: bullet.height },
      { x: tank.x, y: tank.y, width: tank.width, height: tank.height }
    );
  }

  static checkTankMapCollision(tank, map) {
    const corners = [
      { x: tank.x, y: tank.y },
      { x: tank.x + tank.width - 1, y: tank.y },
      { x: tank.x, y: tank.y + tank.height - 1 },
      { x: tank.x + tank.width - 1, y: tank.y + tank.height - 1 }
    ];

    for (let corner of corners) {
      const tileX = Math.floor(corner.x / CONFIG.TILE_SIZE);
      const tileY = Math.floor(corner.y / CONFIG.TILE_SIZE);

      if (tileX < 0 || tileX >= map.width || tileY < 0 || tileY >= map.height) {
        return true;
      }

      const tile = map.getTile(tileX, tileY);
      if (tile === TILE_TYPE.BRICK || tile === TILE_TYPE.STEEL || tile === TILE_TYPE.WATER) {
        return true;
      }
    }

    return false;
  }

  static checkBulletMapCollision(bullet, map) {
    const tileX = Math.floor((bullet.x + bullet.width / 2) / CONFIG.TILE_SIZE);
    const tileY = Math.floor((bullet.y + bullet.height / 2) / CONFIG.TILE_SIZE);

    if (tileX < 0 || tileX >= map.width || tileY < 0 || tileY >= map.height) {
      return { collision: true, destroy: true };
    }

    const tile = map.getTile(tileX, tileY);
    if (tile === TILE_TYPE.BRICK) {
      map.setTile(tileX, tileY, TILE_TYPE.EMPTY);
      return { collision: true, destroy: true, tile: { x: tileX, y: tileY } };
    } else if (tile === TILE_TYPE.STEEL) {
      return { collision: true, destroy: true };
    } else if (tile === TILE_TYPE.BASE) {
      return { collision: true, destroy: true, base: true };
    }

    return { collision: false, destroy: false };
  }
}

// ==================== 子弹类 ====================

class Bullet {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = 0;
    this.y = 0;
    this.width = CONFIG.BULLET_SIZE;
    this.height = CONFIG.BULLET_SIZE;
    this.direction = DIRECTION.UP;
    this.speed = 8;
    this.owner = null; // 'player' or 'enemy'
    this.active = false;
  }

  spawn(x, y, direction, owner) {
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.owner = owner;
    this.active = true;

    // 调整子弹起始位置到坦克中心
    const offset = (CONFIG.TANK_SIZE - CONFIG.BULLET_SIZE) / 2;
    this.x += offset;
    this.y += offset;
  }

  update() {
    if (!this.active) return;

    switch (this.direction) {
      case DIRECTION.UP:
        this.y -= this.speed;
        break;
      case DIRECTION.RIGHT:
        this.x += this.speed;
        break;
      case DIRECTION.DOWN:
        this.y += this.speed;
        break;
      case DIRECTION.LEFT:
        this.x -= this.speed;
        break;
    }

    // 检查是否超出边界
    if (this.x < 0 || this.x > CONFIG.GAME_WIDTH ||
        this.y < 0 || this.y > CONFIG.GAME_HEIGHT) {
      this.active = false;
    }
  }

  render(ctx) {
    if (!this.active) return;

    ctx.fillStyle = this.owner === 'player' ? '#FFD700' : '#FF6B6B';
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}

// ==================== 坦克基类 ====================

class Tank {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = CONFIG.TANK_SIZE;
    this.height = CONFIG.TANK_SIZE;
    this.direction = DIRECTION.UP;
    this.speed = 2;
    this.hp = 1;
    this.active = true;
    this.lastShot = 0;
    this.shootCooldown = 500; // 射击冷却时间（毫秒）
    this.color = '#4CAF50';
  }

  move(direction, map) {
    if (!this.active) return;

    this.direction = direction;

    const prevX = this.x;
    const prevY = this.y;

    switch (direction) {
      case DIRECTION.UP:
        this.y -= this.speed;
        break;
      case DIRECTION.RIGHT:
        this.x += this.speed;
        break;
      case DIRECTION.DOWN:
        this.y += this.speed;
        break;
      case DIRECTION.LEFT:
        this.x -= this.speed;
        break;
    }

    // 边界检查
    this.x = Math.max(0, Math.min(CONFIG.GAME_WIDTH - this.width, this.x));
    this.y = Math.max(0, Math.min(CONFIG.GAME_HEIGHT - this.height, this.y));

    // 地图碰撞检测
    if (Collision.checkTankMapCollision(this, map)) {
      this.x = prevX;
      this.y = prevY;
    }
  }

  canShoot() {
    return this.active && Date.now() - this.lastShot >= this.shootCooldown;
  }

  shoot(bulletPool) {
    if (!this.canShoot()) return null;

    this.lastShot = Date.now();
    const bullet = bulletPool.get();
    
    // 计算子弹起始位置
    let bx = this.x;
    let by = this.y;

    switch (this.direction) {
      case DIRECTION.UP:
        by -= CONFIG.BULLET_SIZE;
        break;
      case DIRECTION.RIGHT:
        bx += this.width;
        break;
      case DIRECTION.DOWN:
        by += this.height;
        break;
      case DIRECTION.LEFT:
        bx -= CONFIG.BULLET_SIZE;
        break;
    }

    bullet.spawn(bx, by, this.direction, this instanceof PlayerTank ? 'player' : 'enemy');
    return bullet;
  }

  takeDamage() {
    this.hp--;
    if (this.hp <= 0) {
      this.active = false;
      return true; // destroyed
    }
    return false;
  }

  render(ctx) {
    if (!this.active) return;

    ctx.save();
    ctx.translate(this.x + this.width / 2, this.y + this.height / 2);

    // 根据方向旋转
    const angles = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
    ctx.rotate(angles[this.direction]);

    // 绘制坦克身体
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

    // 绘制炮管
    ctx.fillStyle = '#333';
    ctx.fillRect(-3, -this.height / 2 - 8, 6, 12);

    // 绘制履带
    ctx.fillStyle = '#222';
    ctx.fillRect(-this.width / 2 - 2, -this.height / 2, 4, this.height);
    ctx.fillRect(this.width / 2 - 2, -this.height / 2, 4, this.height);

    ctx.restore();
  }
}

// ==================== 玩家坦克类 ====================

class PlayerTank extends Tank {
  constructor(x, y) {
    super(x, y);
    this.speed = 3;
    this.hp = CONFIG.PLAYER_LIVES;
    this.shootCooldown = 300;
    this.color = '#4CAF50';
    this.score = 0;
  }

  update(keys, map, bulletPool) {
    if (!this.active) return;

    // 移动控制
    if (keys['w'] || keys['W']) {
      this.move(DIRECTION.UP, map);
    } else if (keys['s'] || keys['S']) {
      this.move(DIRECTION.DOWN, map);
    } else if (keys['a'] || keys['A']) {
      this.move(DIRECTION.LEFT, map);
    } else if (keys['d'] || keys['D']) {
      this.move(DIRECTION.RIGHT, map);
    }

    // 射击控制
    if (keys[' '] && this.canShoot()) {
      this.shoot(bulletPool);
    }
  }
}

// ==================== 敌方坦克类 ====================

class EnemyTank extends Tank {
  constructor(x, y) {
    super(x, y);
    this.speed = 1.5;
    this.hp = 1;
    this.shootCooldown = 1500;
    this.color = '#FF6B6B';
    this.aiState = 'patrol';
    this.patrolDirection = DIRECTION.DOWN;
    this.changeDirectionTimer = 0;
    this.targetX = x;
    this.targetY = y;
  }

  update(player, map, bulletPool) {
    if (!this.active) return;

    this.changeDirectionTimer++;

    // AI 决策
    if (this.aiState === 'patrol') {
      this.patrol(map);
    } else if (this.aiState === 'chase') {
      this.chase(player, map);
    }

    // 随机改变方向
    if (this.changeDirectionTimer > 60) {
      this.changeDirectionTimer = 0;
      this.patrolDirection = Math.floor(Math.random() * 4);
    }

    // 随机射击
    if (Math.random() < 0.02 && this.canShoot()) {
      this.shoot(bulletPool);
    }
  }

  patrol(map) {
    // 检查前方是否有障碍
    const prevX = this.x;
    const prevY = this.y;
    
    this.move(this.patrolDirection, map);

    // 如果移动失败，改变方向
    if (this.x === prevX && this.y === prevY) {
      this.patrolDirection = Math.floor(Math.random() * 4);
    }
  }

  chase(player, map) {
    if (!player || !player.active) {
      this.aiState = 'patrol';
      return;
    }

    // 计算到玩家的方向
    const dx = player.x - this.x;
    const dy = player.y - this.y;

    if (Math.abs(dx) > Math.abs(dy)) {
      this.move(dx > 0 ? DIRECTION.RIGHT : DIRECTION.LEFT, map);
    } else {
      this.move(dy > 0 ? DIRECTION.DOWN : DIRECTION.UP, map);
    }

    // 定期切换回巡逻状态
    if (Math.random() < 0.01) {
      this.aiState = 'patrol';
    }
  }
}

// ==================== 地图管理器 ====================

class GameMap {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.tiles = [];
    this.initialize();
  }

  initialize() {
    // 创建空地图
    for (let y = 0; y < this.height; y++) {
      this.tiles[y] = [];
      for (let x = 0; x < this.width; x++) {
        this.tiles[y][x] = TILE_TYPE.EMPTY;
      }
    }

    // 生成随机地图
    this.generateRandomMap();
  }

  generateRandomMap() {
    // 随机放置砖块
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (Math.random() < 0.15) {
          this.tiles[y][x] = TILE_TYPE.BRICK;
        } else if (Math.random() < 0.03) {
          this.tiles[y][x] = TILE_TYPE.STEEL;
        } else if (Math.random() < 0.02) {
          this.tiles[y][x] = TILE_TYPE.WATER;
        }
      }
    }

    // 放置基地
    const baseX = Math.floor(this.width / 2);
    const baseY = this.height - 2;
    this.tiles[baseY][baseX] = TILE_TYPE.BASE;
    this.tiles[baseY][baseX - 1] = TILE_TYPE.BRICK;
    this.tiles[baseY][baseX + 1] = TILE_TYPE.BRICK;
    this.tiles[baseY - 1][baseX] = TILE_TYPE.BRICK;

    // 清空玩家出生点
    for (let y = 0; y < 3; y++) {
      for (let x = 0; x < 4; x++) {
        this.tiles[y][x] = TILE_TYPE.EMPTY;
      }
    }

    // 清空敌方出生点
    for (let y = 0; y < 3; y++) {
      for (let x = this.width - 4; x < this.width; x++) {
        this.tiles[y][x] = TILE_TYPE.EMPTY;
      }
    }
  }

  getTile(x, y) {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
      return TILE_TYPE.EMPTY;
    }
    return this.tiles[y][x];
  }

  setTile(x, y, type) {
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      this.tiles[y][x] = type;
    }
  }

  render(ctx) {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const tile = this.tiles[y][x];
        const px = x * CONFIG.TILE_SIZE;
        const py = y * CONFIG.TILE_SIZE;

        switch (tile) {
          case TILE_TYPE.BRICK:
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(px, py, CONFIG.TILE_SIZE, CONFIG.TILE_SIZE);
            // 砖块纹理
            ctx.strokeStyle = '#654321';
            ctx.lineWidth = 2;
            ctx.strokeRect(px, py, CONFIG.TILE_SIZE, CONFIG.TILE_SIZE);
            break;

          case TILE_TYPE.STEEL:
            ctx.fillStyle = '#708090';
            ctx.fillRect(px, py, CONFIG.TILE_SIZE, CONFIG.TILE_SIZE);
            // 钢铁纹理
            ctx.strokeStyle = '#505050';
            ctx.lineWidth = 2;
            ctx.strokeRect(px, py, CONFIG.TILE_SIZE, CONFIG.TILE_SIZE);
            break;

          case TILE_TYPE.WATER:
            ctx.fillStyle = '#4169E1';
            ctx.fillRect(px, py, CONFIG.TILE_SIZE, CONFIG.TILE_SIZE);
            break;

          case TILE_TYPE.BASE:
            ctx.fillStyle = '#FFD700';
            ctx.fillRect(px, py, CONFIG.TILE_SIZE, CONFIG.TILE_SIZE);
            ctx.fillStyle = '#000';
            ctx.font = '20px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('★', px + CONFIG.TILE_SIZE / 2, py + CONFIG.TILE_SIZE / 2 + 7);
            break;
        }
      }
    }
  }
}

// ==================== 渲染器 ====================

class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.canvas.width = CONFIG.GAME_WIDTH;
    this.canvas.height = CONFIG.GAME_HEIGHT;

    // 创建分层 canvas
    this.backgroundCanvas = document.createElement('canvas');
    this.backgroundCanvas.width = CONFIG.GAME_WIDTH;
    this.backgroundCanvas.height = CONFIG.GAME_HEIGHT;
    this.backgroundCtx = this.backgroundCanvas.getContext('2d');

    this.mapCanvas = document.createElement('canvas');
    this.mapCanvas.width = CONFIG.GAME_WIDTH;
    this.mapCanvas.height = CONFIG.GAME_HEIGHT;
    this.mapCtx = this.mapCanvas.getContext('2d');
  }

  clear() {
    this.ctx.fillStyle = '#000';
    this.ctx.fillRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);
  }

  renderBackground() {
    // 绘制网格背景
    this.backgroundCtx.fillStyle = '#1a1a1a';
    this.backgroundCtx.fillRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);

    this.backgroundCtx.strokeStyle = '#2a2a2a';
    this.backgroundCtx.lineWidth = 1;

    for (let x = 0; x <= CONFIG.GAME_WIDTH; x += CONFIG.TILE_SIZE) {
      this.backgroundCtx.beginPath();
      this.backgroundCtx.moveTo(x, 0);
      this.backgroundCtx.lineTo(x, CONFIG.GAME_HEIGHT);
      this.backgroundCtx.stroke();
    }

    for (let y = 0; y <= CONFIG.GAME_HEIGHT; y += CONFIG.TILE_SIZE) {
      this.backgroundCtx.beginPath();
      this.backgroundCtx.moveTo(0, y);
      this.backgroundCtx.lineTo(CONFIG.GAME_WIDTH, y);
      this.backgroundCtx.stroke();
    }
  }

  renderMap(map) {
    this.mapCtx.clearRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);
    map.render(this.mapCtx);
  }

  compose() {
    this.clear();
    this.ctx.drawImage(this.backgroundCanvas, 0, 0);
    this.ctx.drawImage(this.mapCanvas, 0, 0);
  }

  renderUI(game) {
    this.ctx.fillStyle = '#FFF';
    this.ctx.font = '16px Arial';
    this.ctx.textAlign = 'left';

    // 分数
    this.ctx.fillText(`分数: ${game.player ? game.player.score : 0}`, 10, 25);

    // 生命值
    this.ctx.fillText(`生命: ${game.player ? game.player.hp : 0}`, 10, 45);

    // 敌人数量
    this.ctx.fillText(`敌人: ${game.enemies.length}`, 10, 65);

    // 游戏状态
    if (game.gameState === 'gameover') {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      this.ctx.fillRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);
      this.ctx.fillStyle = '#FF0000';
      this.ctx.font = '48px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('游戏结束', CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2);
      this.ctx.fillStyle = '#FFF';
      this.ctx.font = '24px Arial';
      this.ctx.fillText('按 R 重新开始', CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2 + 50);
    } else if (game.gameState === 'victory') {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      this.ctx.fillRect(0, 0, CONFIG.GAME_WIDTH, CONFIG.GAME_HEIGHT);
      this.ctx.fillStyle = '#FFD700';
      this.ctx.font = '48px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('胜利！', CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2);
      this.ctx.fillStyle = '#FFF';
      this.ctx.font = '24px Arial';
      this.ctx.fillText('按 R 重新开始', CONFIG.GAME_WIDTH / 2, CONFIG.GAME_HEIGHT / 2 + 50);
    }
  }
}

// ==================== 游戏主控制器 ====================

class Game {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      throw new Error(`Canvas element with id "${canvasId}" not found`);
    }

    this.renderer = new Renderer(this.canvas);
    this.map = new GameMap(
      Math.floor(CONFIG.GAME_WIDTH / CONFIG.TILE_SIZE),
      Math.floor(CONFIG.GAME_HEIGHT / CONFIG.TILE_SIZE)
    );

    // 创建对象池
    this.bulletPool = new ObjectPool(
      () => new Bullet(),
      (bullet) => bullet.reset(),
      20
    );

    // 游戏对象
    this.player = null;
    this.enemies = [];
    this.keys = {};

    // 游戏状态
    this.gameState = 'playing'; // playing, gameover, victory
    this.lastTime = 0;
    this.enemySpawnTimer = 0;
    this.enemiesKilled = 0;
    this.totalEnemies = 20;

    // 绑定事件
    this.bindEvents();

    // 初始化
    this.init();
  }

  init() {
    // 重置游戏状态
    this.gameState = 'playing';
    this.enemiesKilled = 0;
    this.enemySpawnTimer = 0;

    // 重置地图
    this.map.initialize();

    // 创建玩家
    this.player = new PlayerTank(CONFIG.TILE_SIZE * 1, CONFIG.TILE_SIZE * 1);

    // 清空敌人
    this.enemies = [];

    // 清空对象池
    this.bulletPool.releaseAll();

    // 预渲染背景
    this.renderer.renderBackground();
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key] = true;

      // 重新开始游戏
      if ((e.key === 'r' || e.key === 'R') && 
          (this.gameState === 'gameover' || this.gameState === 'victory')) {
        this.init();
      }

      // 阻止方向键和空格键的默认行为
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key] = false;
    });
  }

  spawnEnemy() {
    if (this.enemies.length >= CONFIG.MAX_ENEMIES) return;

    // 随机选择出生点（右上角区域）
    const spawnX = CONFIG.GAME_WIDTH - CONFIG.TILE_SIZE * (1 + Math.floor(Math.random() * 3));
    const spawnY = CONFIG.TILE_SIZE * (1 + Math.floor(Math.random() * 2));

    const enemy = new EnemyTank(spawnX, spawnY);
    this.enemies.push(enemy);
  }

  update(deltaTime) {
    if (this.gameState !== 'playing') return;

    // 更新玩家
    if (this.player && this.player.active) {
      this.player.update(this.keys, this.map, this.bulletPool);
    } else {
      this.gameState = 'gameover';
    }

    // 生成敌人
    this.enemySpawnTimer += deltaTime;
    if (this.enemySpawnTimer >= CONFIG.ENEMY_SPAWN_INTERVAL && 
        this.enemiesKilled < this.totalEnemies) {
      this.spawnEnemy();
      this.enemySpawnTimer = 0;
    }

    // 更新敌人
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];
      if (enemy.active) {
        enemy.update(this.player, this.map, this.bulletPool);
      } else {
        this.enemies.splice(i, 1);
        this.enemiesKilled++;
        if (this.player) {
          this.player.score += 100;
        }
      }
    }

    // 检查胜利条件
    if (this.enemiesKilled >= this.totalEnemies && this.enemies.length === 0) {
      this.gameState = 'victory';
    }

    // 更新子弹
    const bullets = this.bulletPool.getActiveObjects();
    for (let i = bullets.length - 1; i >= 0; i--) {
      const bullet = bullets[i];
      bullet.update();

      if (!bullet.active) {
        this.bulletPool.release(bullet);
        continue;
      }

      // 子弹与地图碰撞
      const mapCollision = Collision.checkBulletMapCollision(bullet, this.map);
      if (mapCollision.collision) {
        if (mapCollision.base) {
          this.gameState = 'gameover';
        }
        this.bulletPool.release(bullet);
        continue;
      }

      // 子弹与坦克碰撞
      if (bullet.owner === 'player') {
        // 玩家子弹 vs 敌人
        for (let enemy of this.enemies) {
          if (Collision.checkBulletTankCollision(bullet, enemy)) {
            if (enemy.takeDamage()) {
              if (this.player) {
                this.player.score += 100;
              }
            }
            this.bulletPool.release(bullet);
            break;
          }
        }
      } else {
        // 敌人子弹 vs 玩家
        if (this.player && Collision.checkBulletTankCollision(bullet, this.player)) {
          if (this.player.takeDamage()) {
            this.gameState = 'gameover';
          }
          this.bulletPool.release(bullet);
        }
      }
    }

    // 坦克之间的碰撞
    if (this.player && this.player.active) {
      for (let enemy of this.enemies) {
        if (Collision.checkTankCollision(this.player, enemy)) {
          // 简单的分离逻辑
          const dx = this.player.x - enemy.x;
          const dy = this.player.y - enemy.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > 0) {
            this.player.x += dx / distance * 2;
            this.player.y += dy / distance * 2;
          }
        }
      }
    }

    // 敌人之间的碰撞
    for (let i = 0; i < this.enemies.length; i++) {
      for (let j = i + 1; j < this.enemies.length; j++) {
        if (Collision.checkTankCollision(this.enemies[i], this.enemies[j])) {
          const dx = this.enemies[i].x - this.enemies[j].x;
          const dy = this.enemies[i].y - this.enemies[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > 0) {
            this.enemies[i].x += dx / distance;
            this.enemies[i].y += dy / distance;
          }
        }
      }
    }
  }

  render() {
    // 组合所有层
    this.renderer.compose();

    const ctx = this.renderer.ctx;

    // 渲染子弹
    const bullets = this.bulletPool.getActiveObjects();
    for (let bullet of bullets) {
      bullet.render(ctx);
    }

    // 渲染敌人
    for (let enemy of this.enemies) {
      enemy.render(ctx);
    }

    // 渲染玩家
    if (this.player && this.player.active) {
      this.player.render(ctx);
    }

    // 渲染 UI
    this.renderer.renderUI(this);
  }

  gameLoop(timestamp) {
    const deltaTime = timestamp - this.lastTime;

    // 限制帧率
    if (deltaTime >= 1000 / CONFIG.FPS) {
      this.lastTime = timestamp;

      // 更新地图层（只在地图变化时需要优化）
      this.renderer.renderMap(this.map);

      // 更新游戏逻辑
      this.update(deltaTime);

      // 渲染
      this.render();
    }

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  start() {
    console.log('Starting Battle City...');
    console.log('Controls: WASD to move, SPACE to shoot, R to restart');
    this.gameLoop(0);
  }
}

// ==================== 导出 ====================

// 如果在浏览器环境中
if (typeof window !== 'undefined') {
  window.BattleCity = {
    Game,
    ObjectPool,
    Bullet,
    Tank,
    PlayerTank,
    EnemyTank,
    GameMap,
    Collision,
    CONFIG,
    DIRECTION,
    TILE_TYPE,
    Map: GameMap  // 向后兼容的别名
  };
}

// CommonJS 导出（Node.js）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    Game,
    ObjectPool,
    Bullet,
    Tank,
    PlayerTank,
    EnemyTank,
    GameMap,
    Collision,
    CONFIG,
    DIRECTION,
    TILE_TYPE,
    Map: GameMap  // 向后兼容的别名
  };
}
