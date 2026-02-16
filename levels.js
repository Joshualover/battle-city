/**
 * Battle City - 完整关卡系统
 * 20个关卡，难度从教学关到终极挑战
 */

// ==================== 地图元素定义 ====================
// 0: 空地
// 1: 砖块（可破坏）
// 2: 钢块（不可破坏）
// 3: 草地（可穿过）
// 4: 水域（不可穿过）
// 9: 基地

// ==================== 地图模板 ====================
const EMPTY = 0;
const BRICK = 1;
const STEEL = 2;
const GRASS = 3;
const WATER = 4;
const BASE = 9;

// ==================== 辅助函数 ====================
function createEmptyMap() {
  return Array(26).fill(null).map(() => Array(26).fill(EMPTY));
}

function createBorderMap(innerType = EMPTY) {
  const map = createEmptyMap();
  for (let i = 0; i < 26; i++) {
    map[0][i] = BRICK;
    map[25][i] = BRICK;
    map[i][0] = BRICK;
    map[i][25] = BRICK;
  }
  return map;
}

function createBaseProtection() {
  const protection = [
    [BRICK, BRICK, BRICK],
    [BRICK, BRICK, BRICK],
    [BRICK, BRICK, BRICK]
  ];
  return protection;
}

// ==================== 关卡数据 ====================
const LEVELS = [
  // ===== Level 1-5: 简单（教学关） =====
  {
    level: 1,
    name: "初次交锋",
    difficulty: 1,
    enemyCount: 3,
    enemyTypes: ['normal'],
    mapData: null, // 将在下面生成
    timeLimit: null,
    playerLives: 3,
    baseProtected: true,
    specialFeatures: ['tutorial'],
    description: "教学关 - 熟悉基本操作"
  },
  {
    level: 2,
    name: "小试牛刀",
    difficulty: 1,
    enemyCount: 4,
    enemyTypes: ['normal'],
    mapData: null,
    timeLimit: null,
    playerLives: 3,
    baseProtected: true,
    specialFeatures: [],
    description: "稍微增加敌人数量"
  },
  {
    level: 3,
    name: "初次遭遇",
    difficulty: 1,
    enemyCount: 5,
    enemyTypes: ['normal'],
    mapData: null,
    timeLimit: null,
    playerLives: 3,
    baseProtected: true,
    specialFeatures: [],
    description: "熟悉战斗节奏"
  },
  {
    level: 4,
    name: "快速突袭",
    difficulty: 2,
    enemyCount: 6,
    enemyTypes: ['normal', 'fast'],
    mapData: null,
    timeLimit: null,
    playerLives: 3,
    baseProtected: true,
    specialFeatures: [],
    description: "首次遇到快速坦克"
  },
  {
    level: 5,
    name: "迷宫挑战",
    difficulty: 2,
    enemyCount: 7,
    enemyTypes: ['normal', 'fast'],
    mapData: null,
    timeLimit: 120,
    playerLives: 3,
    baseProtected: false,
    specialFeatures: ['maze', 'time_limit'],
    description: "复杂砖块迷宫，需要快速反应"
  },

  // ===== Level 6-10: 中等难度 =====
  {
    level: 6,
    name: "重型装甲",
    difficulty: 2,
    enemyCount: 8,
    enemyTypes: ['normal', 'fast', 'heavy'],
    mapData: null,
    timeLimit: null,
    playerLives: 3,
    baseProtected: true,
    specialFeatures: [],
    description: "重型坦克首次登场"
  },
  {
    level: 7,
    name: "混合突袭",
    difficulty: 2,
    enemyCount: 9,
    enemyTypes: ['normal', 'fast', 'heavy'],
    mapData: null,
    timeLimit: null,
    playerLives: 3,
    baseProtected: true,
    specialFeatures: [],
    description: "多种敌人混合进攻"
  },
  {
    level: 8,
    name: "草地伏击",
    difficulty: 3,
    enemyCount: 10,
    enemyTypes: ['normal', 'fast', 'heavy'],
    mapData: null,
    timeLimit: null,
    playerLives: 2,
    baseProtected: true,
    specialFeatures: ['grass_ambush'],
    description: "草地提供掩护，小心伏击"
  },
  {
    level: 9,
    name: "钢铁防线",
    difficulty: 3,
    enemyCount: 11,
    enemyTypes: ['normal', 'fast', 'heavy'],
    mapData: null,
    timeLimit: null,
    playerLives: 2,
    baseProtected: true,
    specialFeatures: ['steel_walls'],
    description: "钢块提供坚固防御"
  },
  {
    level: 10,
    name: "钢铁堡垒",
    difficulty: 3,
    enemyCount: 12,
    enemyTypes: ['normal', 'fast', 'heavy'],
    mapData: null,
    timeLimit: 150,
    playerLives: 2,
    baseProtected: false,
    specialFeatures: ['steel_fortress', 'time_limit'],
    description: "大量钢块，战略至关重要"
  },

  // ===== Level 11-15: 困难 =====
  {
    level: 11,
    name: "智能敌人",
    difficulty: 3,
    enemyCount: 13,
    enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
    mapData: null,
    timeLimit: null,
    playerLives: 2,
    baseProtected: true,
    specialFeatures: [],
    description: "智能坦克会追踪玩家"
  },
  {
    level: 12,
    name: "水路阻击",
    difficulty: 3,
    enemyCount: 14,
    enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
    mapData: null,
    timeLimit: null,
    playerLives: 2,
    baseProtected: true,
    specialFeatures: ['water_obstacles'],
    description: "水域限制移动空间"
  },
  {
    level: 13,
    name: "全面进攻",
    difficulty: 4,
    enemyCount: 15,
    enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
    mapData: null,
    timeLimit: null,
    playerLives: 2,
    baseProtected: true,
    specialFeatures: [],
    description: "所有类型敌人同时进攻"
  },
  {
    level: 14,
    name: "复杂地形",
    difficulty: 4,
    enemyCount: 16,
    enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
    mapData: null,
    timeLimit: null,
    playerLives: 2,
    baseProtected: false,
    specialFeatures: ['complex_terrain'],
    description: "地形复杂，需要精心规划"
  },
  {
    level: 15,
    name: "水域战场",
    difficulty: 4,
    enemyCount: 17,
    enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
    mapData: null,
    timeLimit: 180,
    playerLives: 1,
    baseProtected: false,
    specialFeatures: ['water_battlefield', 'time_limit'],
    description: "大片水域，移动极其受限"
  },

  // ===== Level 16-20: 专家级别 =====
  {
    level: 16,
    name: "绝境求生",
    difficulty: 4,
    enemyCount: 18,
    enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
    mapData: null,
    timeLimit: null,
    playerLives: 1,
    baseProtected: false,
    specialFeatures: ['survival_mode'],
    description: "只有一条命，容错率为零"
  },
  {
    level: 17,
    name: "速度极限",
    difficulty: 4,
    enemyCount: 19,
    enemyTypes: ['fast', 'smart'],
    mapData: null,
    timeLimit: 120,
    playerLives: 1,
    baseProtected: false,
    specialFeatures: ['speed_challenge', 'time_limit'],
    description: "全部是快速和智能坦克"
  },
  {
    level: 18,
    name: "钢铁地狱",
    difficulty: 5,
    enemyCount: 20,
    enemyTypes: ['heavy', 'smart'],
    mapData: null,
    timeLimit: null,
    playerLives: 1,
    baseProtected: false,
    specialFeatures: ['steel_hell'],
    description: "大量钢块和重型坦克"
  },
  {
    level: 19,
    name: "终极考验",
    difficulty: 5,
    enemyCount: 22,
    enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
    mapData: null,
    timeLimit: 200,
    playerLives: 1,
    baseProtected: false,
    specialFeatures: ['ultimate_test', 'time_limit'],
    description: "最终考验前的最后一战"
  },
  {
    level: 20,
    name: "最终决战",
    difficulty: 5,
    enemyCount: 25,
    enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
    mapData: null,
    timeLimit: 300,
    playerLives: 1,
    baseProtected: false,
    specialFeatures: ['final_battle', 'time_limit', 'all_enemy_types'],
    description: "终极挑战 - 所有敌人类型"
  }
];

// ==================== 地图生成器 ====================
function generateMap(levelNum) {
  const map = createEmptyMap();
  
  // 添加基地（位于底部中央）
  map[24][12] = BASE;
  map[24][13] = BASE;
  map[25][12] = BASE;
  map[25][13] = BASE;
  
  // 根据关卡生成不同地图
  switch(levelNum) {
    case 1: // 教学关 - 简单开放
      generateTutorialMap(map);
      break;
    case 2: // 小试牛刀
      generateSimpleMap(map);
      break;
    case 3: // 初次遭遇
      generateBasicMap(map);
      break;
    case 4: // 快速突袭
      generateFastMap(map);
      break;
    case 5: // 迷宫挑战
      generateMazeMap(map);
      break;
    case 6: // 重型装甲
      generateHeavyMap(map);
      break;
    case 7: // 混合突袭
      generateMixedMap(map);
      break;
    case 8: // 草地伏击
      generateGrassMap(map);
      break;
    case 9: // 钢铁防线
      generateSteelDefenseMap(map);
      break;
    case 10: // 钢铁堡垒
      generateSteelFortressMap(map);
      break;
    case 11: // 智能敌人
      generateSmartEnemyMap(map);
      break;
    case 12: // 水路阻击
      generateWaterMap(map);
      break;
    case 13: // 全面进攻
      generateAllOutMap(map);
      break;
    case 14: // 复杂地形
      generateComplexMap(map);
      break;
    case 15: // 水域战场
      generateWaterBattlefieldMap(map);
      break;
    case 16: // 绝境求生
      generateSurvivalMap(map);
      break;
    case 17: // 速度极限
      generateSpeedMap(map);
      break;
    case 18: // 钢铁地狱
      generateSteelHellMap(map);
      break;
    case 19: // 终极考验
      generateUltimateTestMap(map);
      break;
    case 20: // 最终决战
      generateFinalBattleMap(map);
      break;
    default:
      generateBasicMap(map);
  }
  
  return map;
}

// ===== 地图生成函数 =====

function generateTutorialMap(map) {
  // 教学关 - 非常开放，只有少量砖块
  addBorder(map, BRICK);
  
  // 左侧简单砖块
  for (let i = 3; i <= 8; i++) {
    map[i][5] = BRICK;
    map[i][6] = BRICK;
  }
  
  // 右侧简单砖块
  for (let i = 3; i <= 8; i++) {
    map[i][19] = BRICK;
    map[i][20] = BRICK;
  }
  
  // 基地保护
  addBaseProtection(map, BRICK);
}

function generateSimpleMap(map) {
  addBorder(map, BRICK);
  
  // 中央砖块阵列
  for (let i = 8; i <= 17; i++) {
    for (let j = 10; j <= 15; j++) {
      if ((i + j) % 3 === 0) {
        map[i][j] = BRICK;
      }
    }
  }
  
  addBaseProtection(map, BRICK);
}

function generateBasicMap(map) {
  addBorder(map, BRICK);
  
  // 左上角砖块群
  for (let i = 2; i <= 7; i++) {
    for (let j = 2; j <= 7; j++) {
      map[i][j] = BRICK;
    }
  }
  
  // 右上角砖块群
  for (let i = 2; i <= 7; i++) {
    for (let j = 18; j <= 23; j++) {
      map[i][j] = BRICK;
    }
  }
  
  // 中央钢块
  map[12][12] = STEEL;
  map[12][13] = STEEL;
  map[13][12] = STEEL;
  map[13][13] = STEEL;
  
  addBaseProtection(map, BRICK);
}

function generateFastMap(map) {
  addBorder(map, BRICK);
  
  // 快速坦克需要开阔空间，少量障碍物
  for (let i = 5; i <= 20; i++) {
    map[i][8] = BRICK;
    map[i][17] = BRICK;
  }
  
  // 草地掩护
  for (let i = 10; i <= 15; i++) {
    for (let j = 11; j <= 14; j++) {
      map[i][j] = GRASS;
    }
  }
  
  addBaseProtection(map, BRICK);
}

function generateMazeMap(map) {
  addBorder(map, BRICK);
  
  // 复杂的砖块迷宫
  for (let i = 2; i <= 23; i += 2) {
    for (let j = 2; j <= 23; j += 3) {
      map[i][j] = BRICK;
      map[i][j + 1] = BRICK;
    }
  }
  
  for (let i = 3; i <= 22; i += 3) {
    for (let j = 5; j <= 20; j += 4) {
      map[i][j] = BRICK;
    }
  }
  
  // 留出通道
  map[5][12] = EMPTY;
  map[5][13] = EMPTY;
  map[15][12] = EMPTY;
  map[15][13] = EMPTY;
  
  addBaseProtection(map, BRICK);
}

function generateHeavyMap(map) {
  addBorder(map, BRICK);
  
  // 重型坦克需要更多掩护
  // 四角钢块堡垒
  for (let i = 3; i <= 6; i++) {
    for (let j = 3; j <= 6; j++) {
      map[i][j] = STEEL;
    }
  }
  
  for (let i = 3; i <= 6; i++) {
    for (let j = 19; j <= 22; j++) {
      map[i][j] = STEEL;
    }
  }
  
  // 中央砖块群
  for (let i = 10; i <= 15; i++) {
    for (let j = 8; j <= 17; j++) {
      if ((i * j) % 2 === 0) {
        map[i][j] = BRICK;
      }
    }
  }
  
  addBaseProtection(map, STEEL);
}

function generateMixedMap(map) {
  addBorder(map, BRICK);
  
  // 混合地形
  // 左侧砖块
  for (let i = 3; i <= 20; i++) {
    for (let j = 3; j <= 7; j++) {
      map[i][j] = BRICK;
    }
  }
  
  // 右侧钢块
  for (let i = 3; i <= 20; i++) {
    for (let j = 18; j <= 22; j++) {
      if (i % 2 === 0) {
        map[i][j] = STEEL;
      }
    }
  }
  
  // 中央草地
  for (let i = 8; i <= 17; i++) {
    for (let j = 10; j <= 15; j++) {
      map[i][j] = GRASS;
    }
  }
  
  addBaseProtection(map, BRICK);
}

function generateGrassMap(map) {
  addBorder(map, BRICK);
  
  // 大量草地用于伏击
  for (let i = 3; i <= 22; i++) {
    for (let j = 3; j <= 22; j++) {
      if ((i + j) % 4 === 0) {
        map[i][j] = GRASS;
      }
    }
  }
  
  // 隐藏的砖块墙
  for (let i = 10; i <= 15; i++) {
    map[i][7] = BRICK;
    map[i][18] = BRICK;
  }
  
  addBaseProtection(map, BRICK);
}

function generateSteelDefenseMap(map) {
  addBorder(map, STEEL);
  
  // 钢块防线
  for (let i = 2; i <= 10; i++) {
    map[i][7] = STEEL;
    map[i][18] = STEEL;
  }
  
  for (let i = 15; i <= 23; i++) {
    map[i][7] = STEEL;
    map[i][18] = STEEL;
  }
  
  // 中央砖块
  for (let i = 10; i <= 15; i++) {
    for (let j = 10; j <= 15; j++) {
      map[i][j] = BRICK;
    }
  }
  
  addBaseProtection(map, STEEL);
}

function generateSteelFortressMap(map) {
  addBorder(map, STEEL);
  
  // 钢铁堡垒 - 大量钢块
  for (let i = 2; i <= 23; i += 3) {
    for (let j = 2; j <= 23; j += 3) {
      map[i][j] = STEEL;
      map[i][j + 1] = STEEL;
      map[i + 1][j] = STEEL;
      map[i + 1][j + 1] = STEEL;
    }
  }
  
  // 留出通道
  map[5][12] = EMPTY;
  map[5][13] = EMPTY;
  map[12][5] = EMPTY;
  map[12][20] = EMPTY;
  map[20][12] = EMPTY;
  map[20][13] = EMPTY;
  
  // 基地周围钢块
  addBaseProtection(map, STEEL);
  
  // 额外钢块保护
  map[21][10] = STEEL;
  map[21][11] = STEEL;
  map[21][14] = STEEL;
  map[21][15] = STEEL;
}

function generateSmartEnemyMap(map) {
  addBorder(map, BRICK);
  
  // 智能敌人需要复杂地形
  // 螺旋形砖块墙
  for (let i = 5; i <= 20; i++) {
    if (i <= 12) {
      map[i][5 + (i - 5)] = BRICK;
    } else {
      map[i][20 - (i - 12)] = BRICK;
    }
  }
  
  for (let j = 5; j <= 20; j++) {
    if (j <= 12) {
      map[20 - (j - 5)][j] = BRICK;
    } else {
      map[5 + (j - 12)][j] = BRICK;
    }
  }
  
  // 中央钢块
  map[12][12] = STEEL;
  map[12][13] = STEEL;
  map[13][12] = STEEL;
  map[13][13] = STEEL;
  
  addBaseProtection(map, BRICK);
}

function generateWaterMap(map) {
  addBorder(map, BRICK);
  
  // 水域障碍
  // 上部水域
  for (let i = 3; i <= 8; i++) {
    for (let j = 8; j <= 17; j++) {
      map[i][j] = WATER;
    }
  }
  
  // 中部水域
  for (let i = 12; i <= 13; i++) {
    for (let j = 3; j <= 22; j++) {
      map[i][j] = WATER;
    }
  }
  
  // 砖块桥
  map[6][12] = BRICK;
  map[6][13] = BRICK;
  map[12][7] = BRICK;
  map[12][18] = BRICK;
  
  addBaseProtection(map, BRICK);
}

function generateAllOutMap(map) {
  addBorder(map, STEEL);
  
  // 全面进攻 - 随机混合地形
  for (let i = 3; i <= 22; i++) {
    for (let j = 3; j <= 22; j++) {
      const rand = Math.random();
      if (rand < 0.15) {
        map[i][j] = BRICK;
      } else if (rand < 0.20) {
        map[i][j] = STEEL;
      } else if (rand < 0.25) {
        map[i][j] = GRASS;
      } else if (rand < 0.28) {
        map[i][j] = WATER;
      }
    }
  }
  
  // 确保基地周围有通道
  for (let i = 20; i <= 23; i++) {
    for (let j = 10; j <= 15; j++) {
      map[i][j] = EMPTY;
    }
  }
  
  addBaseProtection(map, BRICK);
}

function generateComplexMap(map) {
  addBorder(map, STEEL);
  
  // 复杂地形 - 所有元素混合
  // 外圈砖块
  for (let i = 3; i <= 22; i++) {
    map[i][5] = BRICK;
    map[i][19] = BRICK;
  }
  
  // 内圈钢块
  for (let i = 7; i <= 18; i++) {
    map[i][10] = STEEL;
    map[i][15] = STEEL;
  }
  
  // 草地区域
  for (let i = 8; i <= 17; i++) {
    for (let j = 11; j <= 14; j++) {
      map[i][j] = GRASS;
    }
  }
  
  // 水域陷阱
  map[5][12] = WATER;
  map[5][13] = WATER;
  map[20][12] = WATER;
  map[20][13] = WATER;
  
  addBaseProtection(map, BRICK);
}

function generateWaterBattlefieldMap(map) {
  addBorder(map, STEEL);
  
  // 水域战场 - 大片水域
  // 主水域
  for (let i = 5; i <= 20; i++) {
    for (let j = 5; j <= 10; j++) {
      map[i][j] = WATER;
    }
    for (let j = 15; j <= 20; j++) {
      map[i][j] = WATER;
    }
  }
  
  // 中央安全区
  for (let i = 8; i <= 17; i++) {
    for (let j = 11; j <= 14; j++) {
      map[i][j] = BRICK;
    }
  }
  
  // 砖块桥
  map[12][10] = BRICK;
  map[12][11] = BRICK;
  map[12][14] = BRICK;
  map[12][15] = BRICK;
  
  addBaseProtection(map, STEEL);
}

function generateSurvivalMap(map) {
  addBorder(map, STEEL);
  
  // 绝境求生 - 最小掩体
  // 只有少量砖块掩护
  for (let i = 10; i <= 15; i++) {
    map[i][11] = BRICK;
    map[i][14] = BRICK;
  }
  
  for (let j = 11; j <= 14; j++) {
    map[10][j] = BRICK;
    map[15][j] = BRICK;
  }
  
  // 基地无保护
  // map[24][12] = BASE (already set)
  // map[24][13] = BASE (already set)
}

function generateSpeedMap(map) {
  addBorder(map, BRICK);
  
  // 速度挑战 - 开阔地形
  // 只有中央少量障碍
  for (let i = 12; i <= 13; i++) {
    for (let j = 8; j <= 17; j++) {
      if (j !== 12 && j !== 13) {
        map[i][j] = STEEL;
      }
    }
  }
  
  // 四角草地
  for (let i = 3; i <= 6; i++) {
    for (let j = 3; j <= 6; j++) {
      map[i][j] = GRASS;
    }
    for (let j = 19; j <= 22; j++) {
      map[i][j] = GRASS;
    }
  }
  
  addBaseProtection(map, BRICK);
}

function generateSteelHellMap(map) {
  addBorder(map, STEEL);
  
  // 钢铁地狱 - 大量钢块
  for (let i = 2; i <= 23; i += 2) {
    for (let j = 2; j <= 23; j += 2) {
      map[i][j] = STEEL;
      map[i][j + 1] = STEEL;
    }
  }
  
  // 砖块通道
  for (let i = 5; i <= 20; i += 5) {
    for (let j = 3; j <= 22; j++) {
      if (j !== 12 && j !== 13) {
        map[i][j] = BRICK;
      }
    }
  }
  
  // 基地钢块保护
  addBaseProtection(map, STEEL);
  
  // 额外钢块
  map[21][9] = STEEL;
  map[21][10] = STEEL;
  map[21][15] = STEEL;
  map[21][16] = STEEL;
  map[22][9] = STEEL;
  map[22][16] = STEEL;
}

function generateUltimateTestMap(map) {
  addBorder(map, STEEL);
  
  // 终极考验 - 所有元素
  // 外圈砖块
  for (let i = 3; i <= 22; i++) {
    map[i][4] = BRICK;
    map[i][20] = BRICK;
  }
  
  // 内圈钢块
  for (let i = 6; i <= 19; i++) {
    map[i][9] = STEEL;
    map[i][16] = STEEL;
  }
  
  // 水域
  for (let i = 9; i <= 16; i++) {
    for (let j = 11; j <= 14; j++) {
      if ((i + j) % 2 === 0) {
        map[i][j] = WATER;
      }
    }
  }
  
  // 草地
  for (let i = 4; i <= 9; i++) {
    for (let j = 11; j <= 14; j++) {
      map[i][j] = GRASS;
    }
  }
  
  // 中央砖块
  for (let i = 11; i <= 14; i++) {
    for (let j = 11; j <= 14; j++) {
      map[i][j] = BRICK;
    }
  }
  
  addBaseProtection(map, STEEL);
}

function generateFinalBattleMap(map) {
  addBorder(map, STEEL);
  
  // 最终决战 - 最复杂地形
  // 分层防御
  // 第一层 - 砖块
  for (let i = 3; i <= 22; i++) {
    map[i][6] = BRICK;
    map[i][19] = BRICK;
  }
  
  // 第二层 - 钢块
  for (let i = 5; i <= 20; i++) {
    map[i][9] = STEEL;
    map[i][16] = STEEL;
  }
  
  // 第三层 - 水域
  for (let i = 8; i <= 17; i++) {
    map[i][12] = WATER;
    map[i][13] = WATER;
  }
  
  // 草地区域
  for (let i = 3; i <= 7; i++) {
    for (let j = 10; j <= 15; j++) {
      map[i][j] = GRASS;
    }
  }
  
  for (let i = 18; i <= 22; i++) {
    for (let j = 10; j <= 15; j++) {
      map[i][j] = GRASS;
    }
  }
  
  // 中央钢块要塞
  for (let i = 10; i <= 15; i++) {
    for (let j = 10; j <= 15; j++) {
      map[i][j] = STEEL;
    }
  }
  
  // 通道
  map[12][12] = EMPTY;
  map[12][13] = EMPTY;
  map[13][12] = EMPTY;
  map[13][13] = EMPTY;
  
  // 基地钢块堡垒
  addBaseProtection(map, STEEL);
  map[21][9] = STEEL;
  map[21][10] = STEEL;
  map[21][15] = STEEL;
  map[21][16] = STEEL;
  map[22][9] = STEEL;
  map[22][16] = STEEL;
  map[23][8] = STEEL;
  map[23][17] = STEEL;
}

// ===== 辅助函数 =====

function addBorder(map, type) {
  for (let i = 0; i < 26; i++) {
    map[0][i] = type;
    map[25][i] = type;
    map[i][0] = type;
    map[i][25] = type;
  }
}

function addBaseProtection(map, type) {
  // 基地在 (24,12), (24,13), (25,12), (25,13)
  // 添加保护墙
  map[23][11] = type;
  map[23][12] = type;
  map[23][13] = type;
  map[23][14] = type;
  map[24][11] = type;
  map[24][14] = type;
}

// ==================== 关卡加载和管理 ====================

class LevelManager {
  constructor() {
    this.currentLevel = 1;
    this.unlockedLevels = [1];
    this.completedLevels = [];
  }
  
  // 获取关卡数据
  getLevel(levelNum) {
    if (levelNum < 1 || levelNum > 20) {
      throw new Error(`Invalid level number: ${levelNum}`);
    }
    
    const level = LEVELS[levelNum - 1];
    
    // 生成地图数据（如果还没有）
    if (!level.mapData) {
      level.mapData = generateMap(levelNum);
    }
    
    return { ...level };
  }
  
  // 获取所有关卡列表
  getAllLevels() {
    return LEVELS.map(level => ({
      level: level.level,
      name: level.name,
      difficulty: level.difficulty,
      description: level.description
    }));
  }
  
  // 获取难度分组的关卡
  getLevelsByDifficulty(difficulty) {
    return LEVELS.filter(level => level.difficulty === difficulty);
  }
  
  // 解锁关卡
  unlockLevel(levelNum) {
    if (!this.unlockedLevels.includes(levelNum)) {
      this.unlockedLevels.push(levelNum);
    }
    
    // 解锁下一关
    if (levelNum < 20 && !this.unlockedLevels.includes(levelNum + 1)) {
      this.unlockedLevels.push(levelNum + 1);
    }
  }
  
  // 完成关卡
  completeLevel(levelNum) {
    if (!this.completedLevels.includes(levelNum)) {
      this.completedLevels.push(levelNum);
    }
    this.unlockLevel(levelNum);
  }
  
  // 设置当前关卡
  setCurrentLevel(levelNum) {
    if (this.unlockedLevels.includes(levelNum)) {
      this.currentLevel = levelNum;
      return true;
    }
    return false;
  }
  
  // 获取下一关
  getNextLevel() {
    if (this.currentLevel < 20) {
      return this.currentLevel + 1;
    }
    return null; // 已通关
  }
  
  // 重置进度
  resetProgress() {
    this.currentLevel = 1;
    this.unlockedLevels = [1];
    this.completedLevels = [];
  }
  
  // 获取关卡预览信息
  getLevelPreview(levelNum) {
    const level = this.getLevel(levelNum);
    return {
      level: level.level,
      name: level.name,
      difficulty: level.difficulty,
      description: level.description,
      enemyCount: level.enemyCount,
      enemyTypes: level.enemyTypes,
      playerLives: level.playerLives,
      timeLimit: level.timeLimit,
      baseProtected: level.baseProtected,
      specialFeatures: level.specialFeatures,
      isUnlocked: this.unlockedLevels.includes(levelNum),
      isCompleted: this.completedLevels.includes(levelNum)
    };
  }
  
  // 获取难度统计
  getDifficultyStats() {
    const stats = {
      easy: { total: 0, completed: 0 },
      medium: { total: 0, completed: 0 },
      hard: { total: 0, completed: 0 },
      expert: { total: 0, completed: 0 }
    };
    
    LEVELS.forEach(level => {
      switch(level.difficulty) {
        case 1:
        case 2:
          stats.easy.total++;
          if (this.completedLevels.includes(level.level)) {
            stats.easy.completed++;
          }
          break;
        case 3:
          stats.medium.total++;
          if (this.completedLevels.includes(level.level)) {
            stats.medium.completed++;
          }
          break;
        case 4:
          stats.hard.total++;
          if (this.completedLevels.includes(level.level)) {
            stats.hard.completed++;
          }
          break;
        case 5:
          stats.expert.total++;
          if (this.completedLevels.includes(level.level)) {
            stats.expert.completed++;
          }
          break;
      }
    });
    
    return stats;
  }
}

// ==================== 难度选择界面 ====================
function createDifficultySelection() {
  return {
    easy: {
      name: "简单",
      stars: 1,
      levels: LEVELS.filter(l => l.difficulty <= 2),
      description: "适合新手，熟悉游戏操作",
      color: "#4CAF50"
    },
    medium: {
      name: "中等",
      stars: 2,
      levels: LEVELS.filter(l => l.difficulty === 3),
      description: "标准难度，考验基本技巧",
      color: "#2196F3"
    },
    hard: {
      name: "困难",
      stars: 3,
      levels: LEVELS.filter(l => l.difficulty === 4),
      description: "高难度挑战，需要精通技巧",
      color: "#FF9800"
    },
    expert: {
      name: "专家",
      stars: 4,
      levels: LEVELS.filter(l => l.difficulty === 5),
      description: "极限挑战，只有最强者能通过",
      color: "#F44336"
    }
  };
}

// ==================== 关卡预览功能 ====================
function getLevelMiniMap(levelNum) {
  const level = LEVELS[levelNum - 1];
  const map = level.mapData || generateMap(levelNum);
  
  // 生成简化版的迷你地图（用于预览）
  const miniMap = [];
  const scale = 2; // 缩放比例
  
  for (let i = 0; i < 26; i += scale) {
    const row = [];
    for (let j = 0; j < 26; j += scale) {
      row.push(map[i][j]);
    }
    miniMap.push(row);
  }
  
  return miniMap;
}

// ==================== 导出 ====================
export {
  LEVELS,
  LevelManager,
  createDifficultySelection,
  getLevelMiniMap,
  generateMap,
  EMPTY,
  BRICK,
  STEEL,
  GRASS,
  WATER,
  BASE
};

// 如果是Node.js环境，也支持CommonJS导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LEVELS,
    LevelManager,
    createDifficultySelection,
    getLevelMiniMap,
    generateMap,
    EMPTY,
    BRICK,
    STEEL,
    GRASS,
    WATER,
    BASE
  };
}
