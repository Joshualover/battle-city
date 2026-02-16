/**
 * 坦克大战 - 地图和关卡系统
 * Battle City Maps and Levels
 */

// ==================== 地图元素定义 ====================
export const TILE_TYPE = {
  EMPTY: 0,      // 空地
  BRICK: 1,      // 砖块（需要4发子弹摧毁）
  STEEL: 2,      // 钢块（不可破坏）
  GRASS: 3,      // 草地（透明，可穿过）
  WATER: 4,      // 水域（坦克不可穿过，子弹可穿过）
  BASE: 9        // 基地（玩家保护目标）
};

// 地图元素属性配置
export const TILE_PROPS = {
  [TILE_TYPE.EMPTY]: {
    name: '空地',
    color: '#1a1a1a',
    destructible: false,
    blocksTank: false,
    blocksBullet: false
  },
  [TILE_TYPE.BRICK]: {
    name: '砖块',
    color: '#8B4513',
    borderColor: '#654321',
    destructible: true,
    health: 4,
    blocksTank: true,
    blocksBullet: true
  },
  [TILE_TYPE.STEEL]: {
    name: '钢块',
    color: '#C0C0C0',
    borderColor: '#808080',
    destructible: false,
    blocksTank: true,
    blocksBullet: true
  },
  [TILE_TYPE.GRASS]: {
    name: '草地',
    color: '#228B22',
    opacity: 0.6,
    destructible: false,
    blocksTank: false,
    blocksBullet: false
  },
  [TILE_TYPE.WATER]: {
    name: '水域',
    color: '#4169E1',
    destructible: false,
    blocksTank: true,
    blocksBullet: false
  },
  [TILE_TYPE.BASE]: {
    name: '基地',
    color: '#FFD700',
    borderColor: '#FFA500',
    destructible: true,
    health: 1,
    blocksTank: false,
    blocksBullet: false,
    isBase: true
  }
};

// ==================== 敌方坦克类型 ====================
export const ENEMY_TANK_TYPE = {
  NORMAL: 'normal',    // 普通坦克（白色）
  FAST: 'fast',        // 快速坦克（黄色）
  HEAVY: 'heavy',      // 重型坦克（红色）
  SMART: 'smart'       // 智能坦克（蓝色）
};

export const ENEMY_TANK_CONFIG = {
  [ENEMY_TANK_TYPE.NORMAL]: {
    name: '普通坦克',
    color: '#FFFFFF',
    speed: 1,
    fireRate: 2000,    // 发射间隔（毫秒）
    health: 1,
    points: 100,
    tracking: false
  },
  [ENEMY_TANK_TYPE.FAST]: {
    name: '快速坦克',
    color: '#FFFF00',
    speed: 2,
    fireRate: 1500,
    health: 1,
    points: 200,
    tracking: false
  },
  [ENEMY_TANK_TYPE.HEAVY]: {
    name: '重型坦克',
    color: '#FF0000',
    speed: 0.8,
    fireRate: 1000,
    health: 4,
    points: 300,
    tracking: false
  },
  [ENEMY_TANK_TYPE.SMART]: {
    name: '智能坦克',
    color: '#00BFFF',
    speed: 1.2,
    fireRate: 1800,
    health: 2,
    points: 400,
    tracking: true
  }
};

// ==================== 地图数据 ====================
// 标准地图尺寸：26x26
const MAP_WIDTH = 26;
const MAP_HEIGHT = 26;

// 创建空地图
function createEmptyMap() {
  const map = [];
  for (let y = 0; y < MAP_HEIGHT; y++) {
    map[y] = new Array(MAP_WIDTH).fill(TILE_TYPE.EMPTY);
  }
  return map;
}

// 创建对称的砖墙
function addBrickWall(map, startX, startY, width, height) {
  for (let y = startY; y < startY + height && y < MAP_HEIGHT; y++) {
    for (let x = startX; x < startX + width && x < MAP_WIDTH; x++) {
      if (y >= 0 && x >= 0) {
        map[y][x] = TILE_TYPE.BRICK;
      }
    }
  }
}

// 创建对称的钢墙
function addSteelWall(map, startX, startY, width, height) {
  for (let y = startY; y < startY + height && y < MAP_HEIGHT; y++) {
    for (let x = startX; x < startX + width && x < MAP_WIDTH; x++) {
      if (y >= 0 && x >= 0) {
        map[y][x] = TILE_TYPE.STEEL;
      }
    }
  }
}

// 创建水域
function addWater(map, startX, startY, width, height) {
  for (let y = startY; y < startY + height && y < MAP_HEIGHT; y++) {
    for (let x = startX; x < startX + width && x < MAP_WIDTH; x++) {
      if (y >= 0 && x >= 0) {
        map[y][x] = TILE_TYPE.WATER;
      }
    }
  }
}

// 创建草地
function addGrass(map, startX, startY, width, height) {
  for (let y = startY; y < startY + height && y < MAP_HEIGHT; y++) {
    for (let x = startX; x < startX + width && x < MAP_WIDTH; x++) {
      if (y >= 0 && x >= 0) {
        map[y][x] = TILE_TYPE.GRASS;
      }
    }
  }
}

// 设置基地
function setBase(map, x, y) {
  if (y >= 0 && y < MAP_HEIGHT && x >= 0 && x < MAP_WIDTH) {
    map[y][x] = TILE_TYPE.BASE;
  }
}

// 创建基地保护墙
function addBaseProtection(map, centerX, centerY, withGaps = true) {
  const wallSize = 2;
  for (let dy = -wallSize; dy <= wallSize; dy++) {
    for (let dx = -wallSize; dx <= wallSize; dx++) {
      const x = centerX + dx;
      const y = centerY + dy;
      
      if (x < 0 || x >= MAP_WIDTH || y < 0 || y >= MAP_HEIGHT) continue;
      
      // 基地位置
      if (dx === 0 && dy === 0) {
        map[y][x] = TILE_TYPE.BASE;
        continue;
      }
      
      // 创建缺口（如果启用）
      if (withGaps) {
        if ((dy === 0 && Math.abs(dx) <= 1) || (dx === 0 && Math.abs(dy) <= 1)) {
          map[y][x] = TILE_TYPE.BRICK;
        }
      } else {
        map[y][x] = TILE_TYPE.BRICK;
      }
    }
  }
}

// ==================== 第1关：教学关卡 ====================
function createLevel1() {
  const map = createEmptyMap();
  
  // 简单的砖墙迷宫
  addBrickWall(map, 2, 2, 4, 2);
  addBrickWall(map, 8, 2, 4, 2);
  addBrickWall(map, 14, 2, 4, 2);
  addBrickWall(map, 20, 2, 4, 2);
  
  addBrickWall(map, 2, 6, 2, 4);
  addBrickWall(map, 12, 6, 4, 4);
  addBrickWall(map, 22, 6, 2, 4);
  
  addBrickWall(map, 4, 12, 6, 2);
  addBrickWall(map, 16, 12, 6, 2);
  
  addBrickWall(map, 2, 16, 2, 4);
  addBrickWall(map, 12, 16, 4, 4);
  addBrickWall(map, 22, 16, 2, 4);
  
  // 基地保护（简单）
  addBaseProtection(map, 13, 24, true);
  
  return map;
}

// ==================== 第2关：增加障碍物 ====================
function createLevel2() {
  const map = createEmptyMap();
  
  // 更多砖墙
  addBrickWall(map, 1, 1, 6, 3);
  addBrickWall(map, 19, 1, 6, 3);
  
  // 添加钢块
  addSteelWall(map, 6, 6, 2, 2);
  addSteelWall(map, 18, 6, 2, 2);
  
  addBrickWall(map, 10, 2, 6, 2);
  addBrickWall(map, 10, 8, 6, 2);
  
  // 中间障碍
  addBrickWall(map, 2, 11, 8, 3);
  addBrickWall(map, 16, 11, 8, 3);
  
  addSteelWall(map, 12, 11, 2, 3);
  
  // 水域
  addWater(map, 6, 16, 4, 3);
  addWater(map, 16, 16, 4, 3);
  
  // 草地
  addGrass(map, 11, 15, 4, 4);
  
  // 基地保护
  addBaseProtection(map, 13, 24, true);
  
  // 额外的钢块保护基地
  addSteelWall(map, 10, 22, 1, 2);
  addSteelWall(map, 15, 22, 1, 2);
  
  return map;
}

// ==================== 第3关：复杂地形 ====================
function createLevel3() {
  const map = createEmptyMap();
  
  // 上方复杂结构
  addBrickWall(map, 1, 1, 4, 4);
  addBrickWall(map, 21, 1, 4, 4);
  addSteelWall(map, 5, 1, 2, 2);
  addSteelWall(map, 19, 1, 2, 2);
  
  addBrickWall(map, 9, 1, 8, 2);
  addSteelWall(map, 11, 3, 4, 2);
  
  // 中层防御
  addBrickWall(map, 2, 7, 6, 3);
  addBrickWall(map, 18, 7, 6, 3);
  addSteelWall(map, 10, 6, 6, 1);
  
  // 水域障碍
  addWater(map, 4, 12, 6, 4);
  addWater(map, 16, 12, 6, 4);
  
  // 草地隐蔽区
  addGrass(map, 1, 10, 3, 6);
  addGrass(map, 22, 10, 3, 6);
  addGrass(map, 11, 11, 4, 4);
  
  // 下方迷宫
  addBrickWall(map, 3, 17, 4, 4);
  addBrickWall(map, 19, 17, 4, 4);
  addSteelWall(map, 7, 18, 2, 2);
  addSteelWall(map, 17, 18, 2, 2);
  
  addBrickWall(map, 10, 17, 6, 3);
  
  // 基地加强保护
  addBaseProtection(map, 13, 24, false);
  addSteelWall(map, 9, 21, 1, 3);
  addSteelWall(map, 16, 21, 1, 3);
  
  return map;
}

// ==================== 第4关：挑战关卡 ====================
function createLevel4() {
  const map = createEmptyMap();
  
  // 多路进攻路线
  addBrickWall(map, 1, 1, 8, 2);
  addBrickWall(map, 17, 1, 8, 2);
  addSteelWall(map, 10, 1, 6, 2);
  
  // 上层钢块防御
  addSteelWall(map, 2, 4, 3, 3);
  addSteelWall(map, 21, 4, 3, 3);
  
  // 砖墙通道
  addBrickWall(map, 7, 3, 3, 6);
  addBrickWall(map, 16, 3, 3, 6);
  
  // 中间关键区域
  addSteelWall(map, 11, 5, 4, 4);
  
  // 大片水域
  addWater(map, 3, 10, 8, 3);
  addWater(map, 15, 10, 8, 3);
  
  // 草地掩护
  addGrass(map, 1, 8, 2, 8);
  addGrass(map, 23, 8, 2, 8);
  addGrass(map, 12, 9, 2, 4);
  
  // 中层障碍
  addBrickWall(map, 6, 14, 4, 4);
  addBrickWall(map, 16, 14, 4, 4);
  addSteelWall(map, 11, 14, 4, 2);
  
  // 下方防线
  addBrickWall(map, 2, 19, 6, 2);
  addBrickWall(map, 18, 19, 6, 2);
  addSteelWall(map, 10, 18, 6, 1);
  
  addBrickWall(map, 4, 21, 4, 2);
  addBrickWall(map, 18, 21, 4, 2);
  
  // 基地核心防御
  addBaseProtection(map, 13, 24, false);
  addSteelWall(map, 8, 22, 2, 2);
  addSteelWall(map, 16, 22, 2, 2);
  addBrickWall(map, 10, 20, 6, 2);
  
  return map;
}

// ==================== 第5关：终极关卡 ====================
function createLevel5() {
  const map = createEmptyMap();
  
  // 顶部重型防御
  addSteelWall(map, 1, 1, 5, 2);
  addSteelWall(map, 20, 1, 5, 2);
  addBrickWall(map, 7, 1, 12, 2);
  
  // 第一道防线
  addSteelWall(map, 3, 4, 3, 3);
  addSteelWall(map, 20, 4, 3, 3);
  addBrickWall(map, 8, 3, 10, 4);
  
  // 复杂的水域网络
  addWater(map, 2, 9, 5, 2);
  addWater(map, 8, 9, 10, 2);
  addWater(map, 19, 9, 5, 2);
  
  // 草地战略区
  addGrass(map, 1, 7, 2, 6);
  addGrass(map, 23, 7, 2, 6);
  addGrass(map, 12, 6, 2, 6);
  
  // 中层要塞
  addSteelWall(map, 5, 12, 4, 4);
  addSteelWall(map, 17, 12, 4, 4);
  addBrickWall(map, 10, 11, 6, 6);
  
  // 下方防线
  addWater(map, 4, 17, 6, 2);
  addWater(map, 16, 17, 6, 2);
  
  addSteelWall(map, 1, 16, 3, 4);
  addSteelWall(map, 22, 16, 3, 4);
  
  addBrickWall(map, 7, 15, 12, 2);
  
  // 核心防御圈
  addSteelWall(map, 9, 19, 2, 3);
  addSteelWall(map, 15, 19, 2, 3);
  addBrickWall(map, 6, 18, 14, 3);
  
  addSteelWall(map, 2, 20, 4, 2);
  addSteelWall(map, 20, 20, 4, 2);
  
  // 基地堡垒
  addBaseProtection(map, 13, 24, false);
  addSteelWall(map, 7, 22, 3, 2);
  addSteelWall(map, 16, 22, 3, 2);
  addBrickWall(map, 10, 20, 6, 3);
  
  // 额外的外层防御
  addBrickWall(map, 5, 23, 2, 2);
  addBrickWall(map, 19, 23, 2, 2);
  
  return map;
}

// ==================== 关卡配置 ====================
export const LEVELS = [
  {
    id: 1,
    name: '初出茅庐',
    description: '教学关卡，熟悉基本操作',
    map: createLevel1(),
    enemyCount: 5,
    enemyTypes: [
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.NORMAL
    ],
    spawnPoints: [
      { x: 0, y: 0 },
      { x: 12, y: 0 },
      { x: 25, y: 0 }
    ],
    playerSpawn: { x: 9, y: 24 },
    timeLimit: 180, // 3分钟
    parTime: 120    // 标准时间2分钟
  },
  {
    id: 2,
    name: '小试牛刀',
    description: '增加障碍物，学会利用地形',
    map: createLevel2(),
    enemyCount: 8,
    enemyTypes: [
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY
    ],
    spawnPoints: [
      { x: 0, y: 0 },
      { x: 12, y: 0 },
      { x: 25, y: 0 }
    ],
    playerSpawn: { x: 9, y: 24 },
    timeLimit: 240,
    parTime: 180
  },
  {
    id: 3,
    name: '地形大师',
    description: '复杂地形，需要精心规划路线',
    map: createLevel3(),
    enemyCount: 12,
    enemyTypes: [
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.SMART,
      ENEMY_TANK_TYPE.SMART
    ],
    spawnPoints: [
      { x: 0, y: 0 },
      { x: 12, y: 0 },
      { x: 25, y: 0 }
    ],
    playerSpawn: { x: 9, y: 24 },
    timeLimit: 300,
    parTime: 240
  },
  {
    id: 4,
    name: '绝地反击',
    description: '多路进攻，考验反应速度',
    map: createLevel4(),
    enemyCount: 15,
    enemyTypes: [
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.NORMAL,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.SMART,
      ENEMY_TANK_TYPE.SMART,
      ENEMY_TANK_TYPE.SMART
    ],
    spawnPoints: [
      { x: 0, y: 0 },
      { x: 12, y: 0 },
      { x: 25, y: 0 }
    ],
    playerSpawn: { x: 9, y: 24 },
    timeLimit: 360,
    parTime: 300
  },
  {
    id: 5,
    name: '终极挑战',
    description: '保护基地，击败所有敌人！',
    map: createLevel5(),
    enemyCount: 20,
    enemyTypes: [
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.FAST,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.HEAVY,
      ENEMY_TANK_TYPE.SMART,
      ENEMY_TANK_TYPE.SMART,
      ENEMY_TANK_TYPE.SMART,
      ENEMY_TANK_TYPE.SMART,
      ENEMY_TANK_TYPE.SMART
    ],
    spawnPoints: [
      { x: 0, y: 0 },
      { x: 12, y: 0 },
      { x: 25, y: 0 }
    ],
    playerSpawn: { x: 9, y: 24 },
    timeLimit: 480,
    parTime: 360
  }
];

// ==================== 地图渲染类 ====================
export class MapRenderer {
  constructor(canvas, tileSize = 24) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.tileSize = tileSize;
    this.map = null;
    this.tileHealth = new Map(); // 存储砖块生命值
  }
  
  // 加载地图
  loadMap(map) {
    this.map = map;
    this.initTileHealth();
    this.resizeCanvas();
  }
  
  // 初始化砖块生命值
  initTileHealth() {
    this.tileHealth.clear();
    for (let y = 0; y < this.map.length; y++) {
      for (let x = 0; x < this.map[y].length; x++) {
        if (this.map[y][x] === TILE_TYPE.BRICK) {
          this.tileHealth.set(`${x},${y}`, 4);
        }
      }
    }
  }
  
  // 调整画布大小
  resizeCanvas() {
    if (!this.map) return;
    this.canvas.width = this.map[0].length * this.tileSize;
    this.canvas.height = this.map.length * this.tileSize;
  }
  
  // 渲染地图
  render() {
    if (!this.map) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 绘制背景
    this.ctx.fillStyle = TILE_PROPS[TILE_TYPE.EMPTY].color;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 绘制地图元素
    for (let y = 0; y < this.map.length; y++) {
      for (let x = 0; x < this.map[y].length; x++) {
        const tile = this.map[y][x];
        if (tile !== TILE_TYPE.EMPTY) {
          this.drawTile(x, y, tile);
        }
      }
    }
  }
  
  // 绘制单个图块
  drawTile(x, y, type) {
    const props = TILE_PROPS[type];
    const screenX = x * this.tileSize;
    const screenY = y * this.tileSize;
    
    this.ctx.save();
    
    if (type === TILE_TYPE.GRASS) {
      // 草地 - 半透明
      this.ctx.globalAlpha = props.opacity || 1;
      this.ctx.fillStyle = props.color;
      this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
      
      // 草地纹理
      this.ctx.strokeStyle = '#1a5c1a';
      this.ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        const gx = screenX + Math.random() * this.tileSize;
        const gy = screenY + Math.random() * this.tileSize;
        this.ctx.beginPath();
        this.ctx.moveTo(gx, gy);
        this.ctx.lineTo(gx + 3, gy - 5);
        this.ctx.stroke();
      }
    } else if (type === TILE_TYPE.WATER) {
      // 水域 - 波纹效果
      this.ctx.fillStyle = props.color;
      this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
      
      this.ctx.strokeStyle = '#6495ED';
      this.ctx.lineWidth = 1;
      const time = Date.now() / 1000;
      for (let i = 0; i < 2; i++) {
        const offset = Math.sin(time + i) * 3;
        this.ctx.beginPath();
        this.ctx.moveTo(screenX + 2, screenY + this.tileSize / 2 + offset);
        this.ctx.lineTo(screenX + this.tileSize - 2, screenY + this.tileSize / 2 + offset);
        this.ctx.stroke();
      }
    } else if (type === TILE_TYPE.BRICK) {
      // 砖块 - 根据生命值改变颜色
      const health = this.tileHealth.get(`${x},${y}`) || 4;
      const healthRatio = health / 4;
      
      this.ctx.fillStyle = props.color;
      this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
      
      // 砖块纹理
      this.ctx.strokeStyle = props.borderColor;
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(screenX, screenY, this.tileSize, this.tileSize);
      
      // 砖块分割线
      this.ctx.beginPath();
      this.ctx.moveTo(screenX, screenY + this.tileSize / 2);
      this.ctx.lineTo(screenX + this.tileSize, screenY + this.tileSize / 2);
      this.ctx.stroke();
      
      // 损伤效果
      if (healthRatio < 1) {
        this.ctx.fillStyle = `rgba(0, 0, 0, ${1 - healthRatio})`;
        this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
      }
    } else if (type === TILE_TYPE.STEEL) {
      // 钢块 - 金属光泽
      const gradient = this.ctx.createLinearGradient(
        screenX, screenY, screenX + this.tileSize, screenY + this.tileSize
      );
      gradient.addColorStop(0, '#D3D3D3');
      gradient.addColorStop(0.5, '#C0C0C0');
      gradient.addColorStop(1, '#A9A9A9');
      
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
      
      this.ctx.strokeStyle = props.borderColor;
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(screenX + 1, screenY + 1, this.tileSize - 2, this.tileSize - 2);
      
      // 高光
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      this.ctx.fillRect(screenX + 2, screenY + 2, this.tileSize / 2 - 2, this.tileSize / 2 - 2);
    } else if (type === TILE_TYPE.BASE) {
      // 基地 - 鹰标志
      this.ctx.fillStyle = props.color;
      this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
      
      this.ctx.strokeStyle = props.borderColor;
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(screenX, screenY, this.tileSize, this.tileSize);
      
      // 绘制鹰（简化）
      this.ctx.fillStyle = props.borderColor;
      this.ctx.beginPath();
      this.ctx.moveTo(screenX + this.tileSize / 2, screenY + 4);
      this.ctx.lineTo(screenX + this.tileSize - 4, screenY + this.tileSize - 4);
      this.ctx.lineTo(screenX + this.tileSize / 2, screenY + this.tileSize - 8);
      this.ctx.lineTo(screenX + 4, screenY + this.tileSize - 4);
      this.ctx.closePath();
      this.ctx.fill();
    }
    
    this.ctx.restore();
  }
  
  // 更新砖块生命值
  damageTile(x, y, damage = 1) {
    if (!this.map || this.map[y][x] !== TILE_TYPE.BRICK) return false;
    
    const key = `${x},${y}`;
    const health = this.tileHealth.get(key) || 4;
    const newHealth = Math.max(0, health - damage);
    
    if (newHealth <= 0) {
      this.map[y][x] = TILE_TYPE.EMPTY;
      this.tileHealth.delete(key);
      return true; // 被摧毁
    } else {
      this.tileHealth.set(key, newHealth);
      return false; // 未被摧毁
    }
  }
  
  // 碰撞检测
  isBlocked(x, y, byTank = true) {
    if (!this.map || y < 0 || y >= this.map.length || x < 0 || x >= this.map[0].length) {
      return true;
    }
    
    const tile = this.map[y][x];
    const props = TILE_PROPS[tile];
    
    return byTank ? props.blocksTank : props.blocksBullet;
  }
  
  // 获取地图尺寸
  getMapSize() {
    if (!this.map) return { width: 0, height: 0 };
    return { width: this.map[0].length, height: this.map.length };
  }
  
  // 获取指定位置的图块
  getTile(x, y) {
    if (!this.map || y < 0 || y >= this.map.length || x < 0 || x >= this.map[0].length) {
      return null;
    }
    return this.map[y][x];
  }
  
  // 动画循环
  startAnimation() {
    const animate = () => {
      this.render();
      requestAnimationFrame(animate);
    };
    animate();
  }
}

// ==================== 简单地图编辑器 ====================
export class MapEditor {
  constructor(canvas, tileSize = 24) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.tileSize = tileSize;
    this.map = createEmptyMap();
    this.selectedTile = TILE_TYPE.BRICK;
    this.isDrawing = false;
    
    this.setupCanvas();
    this.setupEvents();
    this.render();
  }
  
  setupCanvas() {
    this.canvas.width = this.map[0].length * this.tileSize;
    this.canvas.height = this.map.length * this.tileSize;
  }
  
  setupEvents() {
    this.canvas.addEventListener('mousedown', (e) => {
      this.isDrawing = true;
      this.handleDraw(e);
    });
    
    this.canvas.addEventListener('mousemove', (e) => {
      if (this.isDrawing) {
        this.handleDraw(e);
      }
    });
    
    this.canvas.addEventListener('mouseup', () => {
      this.isDrawing = false;
    });
    
    this.canvas.addEventListener('mouseleave', () => {
      this.isDrawing = false;
    });
  }
  
  handleDraw(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / this.tileSize);
    const y = Math.floor((e.clientY - rect.top) / this.tileSize);
    
    if (x >= 0 && x < this.map[0].length && y >= 0 && y < this.map.length) {
      this.map[y][x] = this.selectedTile;
      this.render();
    }
  }
  
  setSelectedTile(tileType) {
    this.selectedTile = tileType;
  }
  
  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 绘制背景
    this.ctx.fillStyle = TILE_PROPS[TILE_TYPE.EMPTY].color;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // 绘制网格
    this.ctx.strokeStyle = '#333';
    this.ctx.lineWidth = 0.5;
    for (let x = 0; x <= this.canvas.width; x += this.tileSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.canvas.height);
      this.ctx.stroke();
    }
    for (let y = 0; y <= this.canvas.height; y += this.tileSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.canvas.width, y);
      this.ctx.stroke();
    }
    
    // 绘制图块
    for (let y = 0; y < this.map.length; y++) {
      for (let x = 0; x < this.map[y].length; x++) {
        const tile = this.map[y][x];
        if (tile !== TILE_TYPE.EMPTY) {
          this.drawTile(x, y, tile);
        }
      }
    }
  }
  
  drawTile(x, y, type) {
    const props = TILE_PROPS[type];
    const screenX = x * this.tileSize;
    const screenY = y * this.tileSize;
    
    this.ctx.fillStyle = props.color;
    this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
    
    if (props.borderColor) {
      this.ctx.strokeStyle = props.borderColor;
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(screenX, screenY, this.tileSize, this.tileSize);
    }
  }
  
  clearMap() {
    this.map = createEmptyMap();
    this.render();
  }
  
  getMap() {
    return this.map;
  }
  
  loadMap(map) {
    this.map = JSON.parse(JSON.stringify(map));
    this.render();
  }
  
  exportMap() {
    return JSON.stringify(this.map, null, 2);
  }
  
  importMap(jsonString) {
    try {
      const map = JSON.parse(jsonString);
      if (Array.isArray(map) && map.length === MAP_HEIGHT && map[0].length === MAP_WIDTH) {
        this.map = map;
        this.render();
        return true;
      }
    } catch (e) {
      console.error('Invalid map data:', e);
    }
    return false;
  }
}

// ==================== 工具函数 ====================

// 深度克隆地图
export function cloneMap(map) {
  return JSON.parse(JSON.stringify(map));
}

// 验证地图有效性
export function validateMap(map) {
  if (!Array.isArray(map)) return false;
  if (map.length !== MAP_HEIGHT) return false;
  
  for (const row of map) {
    if (!Array.isArray(row) || row.length !== MAP_WIDTH) return false;
    for (const tile of row) {
      if (tile < 0 || tile > 9) return false;
    }
  }
  
  return true;
}

// 计算地图中特定图块的数量
export function countTiles(map, tileType) {
  let count = 0;
  for (const row of map) {
    for (const tile of row) {
      if (tile === tileType) count++;
    }
  }
  return count;
}

// 获取地图统计信息
export function getMapStats(map) {
  return {
    empty: countTiles(map, TILE_TYPE.EMPTY),
    brick: countTiles(map, TILE_TYPE.BRICK),
    steel: countTiles(map, TILE_TYPE.STEEL),
    grass: countTiles(map, TILE_TYPE.GRASS),
    water: countTiles(map, TILE_TYPE.WATER),
    base: countTiles(map, TILE_TYPE.BASE)
  };
}

// 查找基地位置
export function findBasePosition(map) {
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] === TILE_TYPE.BASE) {
        return { x, y };
      }
    }
  }
  return null;
}

// 导出关卡数据为JSON
export function exportLevel(levelIndex) {
  if (levelIndex < 0 || levelIndex >= LEVELS.length) {
    throw new Error(`Invalid level index: ${levelIndex}`);
  }
  
  const level = LEVELS[levelIndex];
  return {
    id: level.id,
    name: level.name,
    description: level.description,
    map: level.map,
    enemyCount: level.enemyCount,
    enemyTypes: level.enemyTypes,
    spawnPoints: level.spawnPoints,
    playerSpawn: level.playerSpawn,
    timeLimit: level.timeLimit,
    parTime: level.parTime
  };
}

// 导出所有关卡
export function exportAllLevels() {
  return LEVELS.map((level, index) => exportLevel(index));
}

// ==================== 示例使用 ====================

/*
// 在浏览器中使用 MapRenderer:
const canvas = document.getElementById('gameCanvas');
const renderer = new MapRenderer(canvas, 24);

// 加载第一关
renderer.loadMap(LEVELS[0].map);
renderer.startAnimation();

// 检测碰撞
const isBlocked = renderer.isBlocked(10, 10, true);

// 造成伤害
renderer.damageTile(5, 5, 1);

// 使用地图编辑器:
const editorCanvas = document.getElementById('editorCanvas');
const editor = new MapEditor(editorCanvas, 24);

// 设置当前选择的图块
editor.setSelectedTile(TILE_TYPE.BRICK);

// 导出地图
const mapJson = editor.exportMap();
console.log(mapJson);

// 导入地图
editor.importMap(mapJson);

// 获取地图统计
const stats = getMapStats(LEVELS[0].map);
console.log('Level 1 stats:', stats);
*/

export default {
  TILE_TYPE,
  TILE_PROPS,
  ENEMY_TANK_TYPE,
  ENEMY_TANK_CONFIG,
  LEVELS,
  MapRenderer,
  MapEditor,
  cloneMap,
  validateMap,
  countTiles,
  getMapStats,
  findBasePosition,
  exportLevel,
  exportAllLevels
};
