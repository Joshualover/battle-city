const { chromium } = require('playwright');

(async () => {
  console.log('🎮 测试坦克大战游戏...\n');

  const browser = await chromium.launch({
    headless: false,
    channel: 'chrome',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  try {
    console.log('📂 打开 demo.html...');
    await page.goto('http://localhost:8888/demo.html');
    await page.waitForLoadState('networkidle');
    console.log('✅ 页面加载成功');

    console.log('\n📸 截图: 游戏界面...');
    await page.screenshot({ path: '/mnt/data/battle-city/screenshots/demo-screen.png', fullPage: true });
    console.log('✅ 截图已保存');

    console.log('\n⏱️  等待5秒观察游戏...');
    await page.waitForTimeout(5000);

    console.log('\n✅ 测试完成！');
    console.log('📸 截图位置: /mnt/data/battle-city/screenshots/demo-screen.png');

  } catch (error) {
    console.error('❌ 错误:', error.message);
  } finally {
    await browser.close();
  }
})();
