# Battle City 关卡系统使用指南

## 📋 概述

本关卡系统包含 **20 个精心设计的关卡**，难度从教学关到终极挑战，适合不同水平的玩家。

## 🎯 关卡分级

### ⭐ 简单（Level 1-5）
- **目标**：教学关卡，帮助玩家熟悉操作
- **敌人数量**：3-7 个
- **敌人类型**：普通、快速
- **特点**：地图开放，基地有保护

#### 关卡列表：
1. **初次交锋** (Level 1) - 教学关，熟悉基本操作
2. **小试牛刀** (Level 2) - 稍微增加敌人数量
3. **初次遭遇** (Level 3) - 熟悉战斗节奏
4. **快速突袭** (Level 4) - 首次遇到快速坦克
5. **迷宫挑战** (Level 5) - 复杂砖块迷宫，需要快速反应

### ⭐⭐ 中等（Level 6-10）
- **目标**：标准难度，考验基本技巧
- **敌人数量**：8-12 个
- **敌人类型**：普通、快速、重型
- **特点**：引入重型坦克，地图复杂度提升

#### 关卡列表：
6. **重型装甲** (Level 6) - 重型坦克首次登场
7. **混合突袭** (Level 7) - 多种敌人混合进攻
8. **草地伏击** (Level 8) - 草地提供掩护，小心伏击
9. **钢铁防线** (Level 9) - 钢块提供坚固防御
10. **钢铁堡垒** (Level 10) - 大量钢块，战略至关重要

### ⭐⭐⭐ 困难（Level 11-15）
- **目标**：高难度挑战，需要精通技巧
- **敌人数量**：13-17 个
- **敌人类型**：所有类型（包括智能坦克）
- **特点**：智能坦克会追踪玩家，地形复杂

#### 关卡列表：
11. **智能敌人** (Level 11) - 智能坦克会追踪玩家
12. **水路阻击** (Level 12) - 水域限制移动空间
13. **全面进攻** (Level 13) - 所有类型敌人同时进攻
14. **复杂地形** (Level 14) - 地形复杂，需要精心规划
15. **水域战场** (Level 15) - 大片水域，移动极其受限

### ⭐⭐⭐⭐ 专家（Level 16-20）
- **目标**：极限挑战，只有最强者能通过
- **敌人数量**：18-25 个
- **敌人类型**：全部类型
- **特点**：只有1条命，时间限制，极端地形

#### 关卡列表：
16. **绝境求生** (Level 16) - 只有一条命，容错率为零
17. **速度极限** (Level 17) - 全部是快速和智能坦克
18. **钢铁地狱** (Level 18) - 大量钢块和重型坦克
19. **终极考验** (Level 19) - 最终考验前的最后一战
20. **最终决战** (Level 20) - 终极挑战，所有敌人类型

## 🗺️ 地图元素

| 代码 | 元素 | 说明 |
|------|------|------|
| 0 | 空地 | 可自由移动 |
| 1 | 砖块 | 可被子弹破坏 |
| 2 | 钢块 | 不可破坏 |
| 3 | 草地 | 可穿过，提供掩护 |
| 4 | 水域 | 不可穿过 |
| 9 | 基地 | 需要保护的目标 |

## 👾 敌人类型

| 类型 | 颜色 | 特点 |
|------|------|------|
| normal | 白色 | 慢速，血量低 |
| fast | 黄色 | 高速移动 |
| heavy | 红色 | 血量高 |
| smart | 蓝色 | 会追踪玩家 |

## 💻 使用方法

### 基本用法

```javascript
import { LevelManager } from './levels.js';

// 创建关卡管理器
const levelManager = new LevelManager();

// 获取关卡数据
const level1 = levelManager.getLevel(1);
console.log(level1);
// {
//   level: 1,
//   name: "初次交锋",
//   difficulty: 1,
//   enemyCount: 3,
//   enemyTypes: ['normal'],
//   mapData: [[...], [...], ...],
//   timeLimit: null,
//   playerLives: 3,
//   baseProtected: true,
//   specialFeatures: ['tutorial']
// }

// 获取关卡预览
const preview = levelManager.getLevelPreview(1);
console.log(preview);
// {
//   level: 1,
//   name: "初次交锋",
//   difficulty: 1,
//   description: "教学关 - 熟悉基本操作",
//   enemyCount: 3,
//   enemyTypes: ['normal'],
//   playerLives: 3,
//   timeLimit: null,
//   baseProtected: true,
//   specialFeatures: ['tutorial'],
//   isUnlocked: true,
//   isCompleted: false
// }
```

### 关卡进度管理

```javascript
// 完成关卡
levelManager.completeLevel(1);

// 解锁下一关
levelManager.unlockLevel(2);

// 设置当前关卡
levelManager.setCurrentLevel(2);

// 获取下一关
const nextLevel = levelManager.getNextLevel(); // 3

// 重置进度
levelManager.resetProgress();
```

### 获取所有关卡列表

```javascript
// 获取所有关卡
const allLevels = levelManager.getAllLevels();
console.log(allLevels);
// [
//   { level: 1, name: "初次交锋", difficulty: 1, description: "..." },
//   { level: 2, name: "小试牛刀", difficulty: 1, description: "..." },
//   ...
// ]

// 按难度筛选
const easyLevels = levelManager.getLevelsByDifficulty(1);
const mediumLevels = levelManager.getLevelsByDifficulty(2);
```

### 难度选择界面

```javascript
import { createDifficultySelection } from './levels.js';

const difficulties = createDifficultySelection();
console.log(difficulties);
// {
//   easy: {
//     name: "简单",
//     stars: 1,
//     levels: [...],
//     description: "适合新手，熟悉游戏操作",
//     color: "#4CAF50"
//   },
//   medium: { ... },
//   hard: { ... },
//   expert: { ... }
// }
```

### 关卡预览

```javascript
import { getLevelMiniMap } from './levels.js';

// 获取迷你地图（13x13 简化版）
const miniMap = getLevelMiniMap(1);
console.log(miniMap);
// [
//   [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
//   [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
//   ...
// ]
```

### 统计信息

```javascript
// 获取难度统计
const stats = levelManager.getDifficultyStats();
console.log(stats);
// {
//   easy: { total: 5, completed: 3 },
//   medium: { total: 5, completed: 1 },
//   hard: { total: 5, completed: 0 },
//   expert: { total: 5, completed: 0 }
// }
```

## 🎨 特色功能

### 1. 动态地图生成
每个关卡都有独特的地图设计，包括：
- **教学关**：开放地图，易于导航
- **迷宫关**：复杂的砖块迷宫
- **水域关**：大片水域限制移动
- **钢铁关**：大量钢块提供防御
- **混合关**：多种地形元素组合

### 2. 难度曲线平滑
- Level 1-5：渐进式学习
- Level 6-10：逐步增加挑战
- Level 11-15：引入高级机制
- Level 16-20：极限挑战

### 3. 特殊机制
- **时间限制**：某些关卡有倒计时
- **基地保护**：早期关卡基地有围墙保护
- **特殊地形**：草地掩护、水域障碍、钢块堡垒
- **生命限制**：后期关卡只有1条命

## 📊 关卡参数说明

```javascript
{
  level: 1,              // 关卡编号 (1-20)
  name: "初次交锋",      // 关卡名称
  difficulty: 1,         // 难度 (1-5 星)
  enemyCount: 3,         // 敌人数量
  enemyTypes: ['normal'], // 敌人类型数组
  mapData: [...],        // 26x26 地图数组
  timeLimit: null,       // 时间限制（秒），null 表示无限制
  playerLives: 3,        // 玩家生命
  baseProtected: true,   // 基地是否有保护墙
  specialFeatures: [],   // 特殊功能标签
  description: ""        // 关卡描述
}
```

## 🏆 通关策略

### 简单关卡 (1-5)
1. 优先熟悉控制
2. 利用砖块掩护
3. 保护基地

### 中等关卡 (6-10)
1. 优先消灭快速坦克
2. 利用钢块防御
3. 规划进攻路线

### 困难关卡 (11-15)
1. 注意智能坦克追踪
2. 利用地形分割敌人
3. 快速清理轻型坦克

### 专家关卡 (16-20)
1. 完美利用地形
2. 精确控制节奏
3. 零容错率

## 🔧 自定义扩展

### 添加新关卡

```javascript
import { LEVELS, generateMap } from './levels.js';

// 添加新关卡
LEVELS.push({
  level: 21,
  name: "自定义关卡",
  difficulty: 5,
  enemyCount: 30,
  enemyTypes: ['normal', 'fast', 'heavy', 'smart'],
  mapData: null,
  timeLimit: 600,
  playerLives: 1,
  baseProtected: false,
  specialFeatures: ['custom'],
  description: "自定义挑战"
});

// 创建自定义地图生成函数
function generateCustomMap(map) {
  // 你的地图生成逻辑
}
```

## 📝 注意事项

1. **地图大小**：所有地图都是 26x26 数组
2. **基地位置**：固定在底部中央 (24,12), (24,13), (25,12), (25,13)
3. **敌人生成**：在地图顶部区域随机生成
4. **玩家位置**：在基地附近生成
5. **子弹机制**：可破坏砖块，不能破坏钢块和水域

## 🎮 游戏平衡

本关卡系统经过精心设计，确保：
- ✅ 难度曲线平滑
- ✅ 每个关卡都有独特挑战
- ✅ 敌人类型逐步引入
- ✅ 地图设计多样化
- ✅ 适合不同水平玩家

---

**版本**: 1.0.0  
**最后更新**: 2025-02-16  
**作者**: Battle City Level Designer
