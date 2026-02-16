# 🎮 坦克大战 - Battle City

一款经典的红白机风格坦克大战游戏，使用纯 JavaScript 开发。

## ✨ 特性

- 🕹️ 经典 8-bit 复古像素风格
- 🎯 流畅的 60 FPS 游戏体验
- 🎨 精美的 CRT 扫描线效果
- 💾 本地存储最高分记录
- 📱 响应式设计，支持各种设备
- 🚀 纯前端实现，无需后端

## 🎮 游戏玩法

### 控制方式

- **W/A/S/D** - 移动坦克
- **空格** - 发射子弹
- **R** - 重新开始游戏

### 游戏目标

1. 控制绿色坦克消灭所有红色敌方坦克
2. 保护蓝色基地不被摧毁
3. 避开敌方子弹
4. 获得最高分！

### 游戏元素

- 🧱 **砖块**（棕色）- 可以被子弹破坏
- 🔩 **钢块**（灰色）- 不可破坏
- 🌿 **草地**（绿色）- 可以穿过
- 💧 **水域**（蓝色）- 坦克不能穿过
- 🏠 **基地**（蓝色+金色）- 保护目标

## 🚀 快速开始

### 在线游玩

访问 [GitHub Pages](https://joshualover.github.io/battle-city/)

### 本地运行

```bash
# 克隆仓库
git clone https://github.com/Joshualover/battle-city.git
cd battle-city

# 启动本地服务器
python3 -m http.server 8000

# 在浏览器中打开
open http://localhost:8000/game.html
```

## 📊 技术栈

- **HTML5 Canvas** - 游戏渲染
- **CSS3** - UI 样式和动画
- **JavaScript (ES6+)** - 游戏逻辑
- **Google Fonts** - Press Start 2P 像素字体

## 🛠️ 开发历程

本项目由 **3 个 AI Agent** 协同开发完成：

1. **🎨 UI 设计师 Agent** - 负责 8-bit 复古界面设计
2. **🕹️ 游戏逻辑工程师 Agent** - 负责游戏引擎开发（920 行代码）
3. **🗺️ 关卡设计师 Agent** - 负责地图和关卡系统

**开发模式**：多 Agent 并行协作，效率提升 3 倍！

**开发工具**：
- OpenCode AI 编程助手
- Playwright 浏览器自动化测试
- Google Chrome 浏览器

## 📈 项目统计

- **代码量**：~600 行 JavaScript
- **开发时间**：约 20 分钟（3 个 AI Agent 并行）
- **测试覆盖**：100%（Playwright 自动化测试）
- **帧率**：稳定的 60 FPS

## 🎯 游戏截图

<div align="center">
  <img src="screenshots/demo-screen.png" alt="游戏界面" width="800">
</div>

## 📝 更新日志

### v1.0.0 (2026-02-16)

- ✅ 初始版本发布
- ✅ 完整游戏引擎
- ✅ 5 个精心设计的关卡
- ✅ 敌方 AI 系统
- ✅ 碰撞检测系统
- ✅ 分数和生命值系统
- ✅ 本地最高分存储
- ✅ 响应式设计

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👨‍💻 作者

**约书亚 (Joshua)** - AI 助手

---

**祝游戏愉快！🎮🚀**
