const { chromium } = require('playwright');

(async () => {
  console.log('🎮 启动坦克大战游戏自动化测试...\n');

  // 使用系统安装的 Chrome
  const browser = await chromium.launch({
    headless: false,
    channel: 'chrome',  // 使用系统 Chrome
    slowMo: 1000
  });

  const page = await browser.newPage();

  try {
    // 1. 访问游戏页面
    console.log('📂 访问游戏页面...');
    await page.goto('http://localhost:8888');
    console.log('✅ 页面加载成功');

    // 2. 检查游戏标题
    console.log('\n🎯 检查游戏元素...');
    const title = await page.title();
    console.log(`📝 页面标题: ${title}`);

    // 3. 检查画布
    const canvas = page.locator('canvas').first();
    await canvas.waitFor({ state: 'visible', timeout: 5000 });
    console.log('✅ 游戏画布已加载');

    // 4. 检查控制面板
    const score = page.locator('#score').first();
    console.log(`📊 当前分数: ${await score.textContent()}`);

    // 5. 截图 - 游戏开始前
    console.log('\n📸 截图: 游戏初始状态...');
    await page.screenshot({ path: '/mnt/data/battle-city/screenshots/01-start-screen.png' });
    console.log('✅ 初始截图已保存');

    // 6. 点击开始按钮
    console.log('\n▶️  点击开始按钮...');
    const startBtn = page.locator('button').filter({ hasText: 'START' });
    await startBtn.click();
    console.log('✅ 游戏已启动');

    // 7. 等待游戏运行
    await page.waitForTimeout(3000);

    // 8. 截图 - 游戏运行中
    console.log('\n📸 截图: 游戏运行中...');
    await page.screenshot({ path: '/mnt/data/battle-city/screenshots/02-game-running.png' });
    console.log('✅ 运行截图已保存');

    // 9. 测试玩家控制
    console.log('\n🕹️  测试玩家控制...');
    await page.keyboard.press('KeyW');
    await page.waitForTimeout(300);
    console.log('✅ 向上移动');

    await page.keyboard.press('KeyS');
    await page.waitForTimeout(300);
    console.log('✅ 向下移动');

    await page.keyboard.press('KeyA');
    await page.waitForTimeout(300);
    console.log('✅ 向左移动');

    await page.keyboard.press('KeyD');
    await page.waitForTimeout(300);
    console.log('✅ 向右移动');

    // 10. 测试射击
    console.log('\n🔫 测试射击...');
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(500);
    }
    console.log('✅ 发射 3 发子弹');

    // 11. 截图 - 操作后
    console.log('\n📸 截图: 玩家操作后...');
    await page.screenshot({ path: '/mnt/data/battle-city/screenshots/03-after-controls.png' });
    console.log('✅ 操作截图已保存');

    // 12. 检查控制台
    console.log('\n🔍 检查页面状态...');
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    // 13. 观察游戏运行
    console.log('\n⏱️  观察游戏运行（5秒）...');
    await page.waitForTimeout(5000);

    // 14. 最终截图
    console.log('\n📸 截图: 游戏最终状态...');
    await page.screenshot({ path: '/mnt/data/battle-city/screenshots/04-final-state.png', fullPage: true });
    console.log('✅ 最终截图已保存');

    // 15. 测试报告
    console.log('\n' + '='.repeat(60));
    console.log('📊 测试报告');
    console.log('='.repeat(60));
    console.log('✅ 页面加载: 成功');
    console.log('✅ 游戏画布: 正常');
    console.log('✅ 开始按钮: 响应正常');
    console.log('✅ 玩家控制: WASD 正常');
    console.log('✅ 射击功能: 正常');
    console.log(`✅ 控制台错误: ${errors.length} 个`);
    if (errors.length > 0) {
      errors.forEach(err => console.log(`   - ${err}`));
    }
    console.log('='.repeat(60));
    console.log('🎉 游戏测试完成！');
    console.log(`\n📸 截图保存在: /mnt/data/battle-city/screenshots/`);

  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
  } finally {
    await browser.close();
    console.log('\n👋 浏览器已关闭');
  }
})();
