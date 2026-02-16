# 🚀 快速开始指南

## 方法 1: 直接在浏览器中打开（最简单）

1. 打开文件管理器
2. 导航到 `/mnt/data/battle-city/` 目录
3. 双击 `index.html` 文件
4. 游戏将在浏览器中自动启动！

## 方法 2: 使用本地服务器

### 使用 Python（推荐）

```bash
cd /mnt/data/battle-city
python -m http.server 8000
```

然后在浏览器中访问：http://localhost:8000

### 使用 Node.js

```bash
cd /mnt/data/battle-city
npm install  # 首次运行需要安装依赖
npm start    # 自动启动服务器并打开浏览器
```

## 游戏控制

| 按键 | 功能 |
|------|------|
| W | 向上移动 |
| A | 向左移动 |
| S | 向下移动 |
| D | 向右移动 |
| 空格 | 发射子弹 |
| R | 重新开始（游戏结束时） |

## 运行测试

```bash
cd /mnt/data/battle-city
node test.cjs
```

预期输出：
```
🧪 开始运行测试...
✅ 通过: 15
❌ 失败: 0
📈 成功率: 100.0%
```

## 文件说明

| 文件 | 说明 |
|------|------|
| `game.js` | 核心游戏引擎（约 900 行） |
| `index.html` | 游戏启动页面 |
| `test.cjs` | 完整的单元测试套件 |
| `README.md` | 详细的项目文档 |
| `package.json` | 项目配置和脚本 |

## 故障排除

### 游戏无法启动？
1. 检查浏览器控制台（F12）是否有错误
2. 确保 `game.js` 和 `index.html` 在同一目录
3. 尝试使用本地服务器而不是直接打开文件

### 测试失败？
1. 确保安装了 Node.js
2. 运行 `node --check game.js` 检查语法
3. 运行 `node test-export.cjs` 检查导出

## 性能优化建议

- 使用 Chrome 或 Firefox 以获得最佳性能
- 关闭其他浏览器标签页
- 确保显卡驱动已更新
- 如果帧率低，可在 `game.js` 中降低 `CONFIG.FPS` 值

## 下一步

- 📖 阅读完整的 [README.md](README.md) 了解技术细节
- 🎮 开始游戏并尝试击败所有 20 个敌人！
- 🔧 查看 [game.js](game.js) 源代码学习实现细节
- ✏️ 修改 `CONFIG` 对象自定义游戏参数

---

**祝你游戏愉快！** 🎮🚀
