# 🎮 坦克大战地图系统 - 快速参考

## 📦 文件清单

| 文件 | 大小 | 说明 |
|------|------|------|
| `maps.js` | 24.7 KB | 🔧 核心地图系统 |
| `demo.html` | 17.3 KB | 🎨 交互演示页面 |
| `README.md` | 5.9 KB | 📖 详细文档 |
| `PROJECT_SUMMARY.md` | 3.5 KB | 📊 项目总结 |

## 🗺️ 地图元素速查

```
0 = 空地 (黑色)    - 无障碍
1 = 砖块 (棕色)    - 4发子弹摧毁
2 = 钢块 (银灰)    - 不可摧毁
3 = 草地 (绿色)    - 透明可穿过
4 = 水域 (蓝色)    - 坦克不可过
9 = 基地 (金色)    - 保护目标
```

## 🎯 5个关卡

```
第1关 ⭐       教学关卡     5辆敌人
第2关 ⭐⭐     增加障碍     8辆敌人
第3关 ⭐⭐⭐   复杂地形    12辆敌人
第4关 ⭐⭐⭐⭐ 多路进攻    15辆敌人
第5关 ⭐⭐⭐⭐⭐ 终极挑战    20辆敌人
```

## 🤖 敌人类型

```
⚪ 普通坦克 (白) - 速度1,  血量1, 100分
🟡 快速坦克 (黄) - 速度2,  血量1, 200分
🔴 重型坦克 (红) - 速度0.8,血量4, 300分
🔵 智能坦克 (蓝) - 速度1.2,血量2, 400分,追踪玩家
```

## 🚀 快速开始

### 1. 查看演示
```bash
cd /mnt/data/battle-city
python3 -m http.server 8080
# 浏览器访问: http://localhost:8080/demo.html
```

### 2. 使用代码
```javascript
import { LEVELS, MapRenderer } from './maps.js';

const renderer = new MapRenderer(canvas, 24);
renderer.loadMap(LEVELS[0].map);
renderer.startAnimation();
```

### 3. 碰撞检测
```javascript
// 检测坦克是否可通过
renderer.isBlocked(x, y, true);

// 检测子弹是否可通过
renderer.isBlocked(x, y, false);
```

### 4. 破坏砖块
```javascript
// 对砖块造成伤害（1-4点）
renderer.damageTile(x, y, 1);
```

## 🎨 主要类

### MapRenderer（地图渲染）
```javascript
new MapRenderer(canvas, tileSize)
.loadMap(map)
.render()
.startAnimation()
.damageTile(x, y, damage)
.isBlocked(x, y, byTank)
.getTile(x, y)
```

### MapEditor（地图编辑）
```javascript
new MapEditor(canvas, tileSize)
.setSelectedTile(tileType)
.clearMap()
.exportMap()
.importMap(jsonString)
```

## 🛠️ 工具函数

```javascript
cloneMap(map)              // 克隆地图
validateMap(map)           // 验证地图
countTiles(map, type)      // 统计图块
getMapStats(map)           // 获取统计
findBasePosition(map)      // 查找基地
exportLevel(index)         // 导出关卡
```

## 📋 地图尺寸

- **宽度**: 26 格
- **高度**: 26 格
- **总格数**: 676 格
- **标准块大小**: 24 像素
- **画布尺寸**: 624 × 624 像素

## ⌨️ 快捷键（演示页面）

- `1-5` - 切换关卡
- `R` - 重置当前关卡
- `鼠标点击` - 破坏砖块
- `图块按钮` - 切换编辑模式

## 💡 提示

1. 砖块需要 **4发** 子弹才能摧毁
2. 水域坦克不能通过，但**子弹可以**
3. 草地是**半透明**的，可以隐藏
4. 钢块**不可摧毁**，需要绕行
5. 基地被摧毁则**游戏失败**

## 📊 统计数据

```
总代码行数:     1,821 行
核心文件:       1,057 行
关卡数量:       5 个
地图元素:       6 种
敌人类型:       4 种
工具函数:       7 个
类定义:         2 个
```

## 🎯 关键特性

✅ 完整的地图渲染系统
✅ 5个精心设计的关卡
✅ 4种敌方坦克类型
✅ 可视化地图编辑器
✅ 碰撞检测系统
✅ 砖块破坏机制
✅ 丰富的工具函数
✅ 详细的使用文档

---

**位置**: `/mnt/data/battle-city/`
**状态**: ✅ 完成
**版本**: 1.0.0
