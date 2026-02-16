/**
 * 简单的导出测试
 */

try {
  const gameModule = require('./game.js');
  console.log('✅ 成功加载 game.js');
  console.log('导出的对象:', Object.keys(gameModule));
  
  if (gameModule.CONFIG) {
    console.log('✅ CONFIG 已导出');
    console.log('  GAME_WIDTH:', gameModule.CONFIG.GAME_WIDTH);
  } else {
    console.log('❌ CONFIG 未导出');
  }
  
  if (gameModule.DIRECTION) {
    console.log('✅ DIRECTION 已导出');
  } else {
    console.log('❌ DIRECTION 未导出');
  }
  
  if (gameModule.Game) {
    console.log('✅ Game 类已导出');
  } else {
    console.log('❌ Game 类未导出');
  }
  
  if (gameModule.Tank) {
    console.log('✅ Tank 类已导出');
  } else {
    console.log('❌ Tank 类未导出');
  }
  
  if (gameModule.GameMap) {
    console.log('✅ GameMap 类已导出');
  } else {
    console.log('❌ GameMap 类未导出');
  }
  
} catch (error) {
  console.error('❌ 加载失败:', error.message);
  console.error(error.stack);
}
