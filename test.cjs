/**
 * 坦克大战游戏引擎 - 单元测试
 * 
 * 运行测试: node test.js
 */

// 模拟浏览器环境
global.document = {
  createElement: (tag) => ({
    width: 0,
    height: 0,
    getContext: () => ({
      fillRect: () => {},
      strokeRect: () => {},
      fillText: () => {},
      beginPath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
      save: () => {},
      restore: () => {},
      translate: () => {},
      rotate: () => {},
      clearRect: () => {},
      drawImage: () => {},
      fillStyle: '',
      font: '',
      textAlign: '',
      lineWidth: 1,
      strokeStyle: ''
    })
  }),
  getElementById: (id) => ({
    width: 800,
    height: 600,
    getContext: () => ({
      fillRect: () => {},
      strokeRect: () => {},
      fillText: () => {},
      beginPath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
      save: () => {},
      restore: () => {},
      translate: () => {},
      rotate: () => {},
      clearRect: () => {},
      drawImage: () => {}
    })
  })
};

global.window = {
  addEventListener: () => {},
  requestAnimationFrame: (cb) => setTimeout(cb, 16)
};

// 导入游戏模块
const {
  CONFIG,
  DIRECTION,
  TILE_TYPE,
  Collision,
  Bullet,
  Tank,
  PlayerTank,
  EnemyTank,
  GameMap,
  ObjectPool
} = require('./game.js');

// 测试工具
class TestRunner {
  constructor() {
    this.tests = [];
    this.passed = 0;
    this.failed = 0;
  }

  test(name, fn) {
    this.tests.push({ name, fn });
  }

  async run() {
    console.log('\n🧪 开始运行测试...\n');
    console.log('='.repeat(50));

    for (const { name, fn } of this.tests) {
      try {
        await fn();
        this.passed++;
        console.log(`✅ ${name}`);
      } catch (error) {
        this.failed++;
        console.log(`❌ ${name}`);
        console.log(`   错误: ${error.message}`);
      }
    }

    console.log('='.repeat(50));
    console.log(`\n📊 测试结果:`);
    console.log(`   ✅ 通过: ${this.passed}`);
    console.log(`   ❌ 失败: ${this.failed}`);
    console.log(`   📈 成功率: ${((this.passed / this.tests.length) * 100).toFixed(1)}%\n`);

    process.exit(this.failed > 0 ? 1 : 0);
  }
}

const runner = new TestRunner();

// ==================== 测试用例 ====================

// 配置测试
runner.test('CONFIG 应该定义正确的常量', () => {
  if (CONFIG.GAME_WIDTH !== 800) throw new Error('GAME_WIDTH 应该是 800');
  if (CONFIG.GAME_HEIGHT !== 600) throw new Error('GAME_HEIGHT 应该是 600');
  if (CONFIG.FPS !== 60) throw new Error('FPS 应该是 60');
  if (CONFIG.TANK_SIZE !== 36) throw new Error('TANK_SIZE 应该是 36');
});

// 方向枚举测试
runner.test('DIRECTION 应该定义正确的方向', () => {
  if (DIRECTION.UP !== 0) throw new Error('UP 应该是 0');
  if (DIRECTION.RIGHT !== 1) throw new Error('RIGHT 应该是 1');
  if (DIRECTION.DOWN !== 2) throw new Error('DOWN 应该是 2');
  if (DIRECTION.LEFT !== 3) throw new Error('LEFT 应该是 3');
});

// 地图元素测试
runner.test('TILE_TYPE 应该定义正确的类型', () => {
  if (TILE_TYPE.EMPTY !== 0) throw new Error('EMPTY 应该是 0');
  if (TILE_TYPE.BRICK !== 1) throw new Error('BRICK 应该是 1');
  if (TILE_TYPE.STEEL !== 2) throw new Error('STEEL 应该是 2');
  if (TILE_TYPE.WATER !== 3) throw new Error('WATER 应该是 3');
  if (TILE_TYPE.BASE !== 4) throw new Error('BASE 应该是 4');
});

// 对象池测试
runner.test('ObjectPool 应该正确创建和重用对象', () => {
  const pool = new ObjectPool(
    () => ({ value: 0 }),
    (obj) => { obj.value = 0; },
    2
  );

  if (pool.pool.length !== 2) throw new Error('初始池大小应该是 2');

  const obj1 = pool.get();
  obj1.value = 42;

  if (pool.activeObjects.length !== 1) throw new Error('活跃对象数量应该是 1');
  if (obj1.value !== 42) throw new Error('对象值应该是 42');

  pool.release(obj1);

  if (pool.activeObjects.length !== 0) throw new Error('活跃对象数量应该是 0');
  if (pool.pool.length !== 2) throw new Error('池大小应该恢复到 2');

  const obj2 = pool.get();
  if (obj2.value !== 0) throw new Error('重用对象应该被重置');
});

// 子弹类测试
runner.test('Bullet 应该正确初始化和发射', () => {
  const bullet = new Bullet();

  if (bullet.active !== false) throw new Error('新子弹应该是非活跃状态');
  if (bullet.width !== CONFIG.BULLET_SIZE) throw new Error('子弹宽度不正确');
  if (bullet.height !== CONFIG.BULLET_SIZE) throw new Error('子弹高度不正确');

  bullet.spawn(100, 100, DIRECTION.UP, 'player');

  if (bullet.active !== true) throw new Error('发射后子弹应该是活跃状态');
  if (bullet.x !== 100 + (CONFIG.TANK_SIZE - CONFIG.BULLET_SIZE) / 2) {
    throw new Error('子弹 X 位置不正确');
  }
  if (bullet.owner !== 'player') throw new Error('子弹所有者不正确');
});

// 子弹移动测试
runner.test('Bullet 应该正确移动', () => {
  const bullet = new Bullet();
  bullet.spawn(100, 100, DIRECTION.UP, 'player');

  const prevY = bullet.y;
  bullet.update();

  if (bullet.y !== prevY - bullet.speed) throw new Error('子弹应该向上移动');

  bullet.direction = DIRECTION.RIGHT;
  const prevX = bullet.x;
  bullet.update();

  if (bullet.x !== prevX + bullet.speed) throw new Error('子弹应该向右移动');
});

// 坦克基类测试
runner.test('Tank 应该正确初始化', () => {
  const tank = new Tank(50, 50);

  if (tank.x !== 50) throw new Error('坦克 X 位置不正确');
  if (tank.y !== 50) throw new Error('坦克 Y 位置不正确');
  if (tank.width !== CONFIG.TANK_SIZE) throw new Error('坦克宽度不正确');
  if (tank.height !== CONFIG.TANK_SIZE) throw new Error('坦克高度不正确');
  if (tank.hp !== 1) throw new Error('坦克生命值应该是 1');
  if (tank.active !== true) throw new Error('坦克应该是活跃状态');
});

// 玩家坦克测试
runner.test('PlayerTank 应该正确初始化', () => {
  const player = new PlayerTank(0, 0);

  if (player.speed !== 3) throw new Error('玩家速度应该是 3');
  if (player.hp !== CONFIG.PLAYER_LIVES) throw new Error('玩家生命值不正确');
  if (player.shootCooldown !== 300) throw new Error('射击冷却时间不正确');
  if (player.color !== '#4CAF50') throw new Error('玩家颜色不正确');
});

// 敌方坦克测试
runner.test('EnemyTank 应该正确初始化', () => {
  const enemy = new EnemyTank(100, 100);

  if (enemy.speed !== 1.5) throw new Error('敌方坦克速度应该是 1.5');
  if (enemy.hp !== 1) throw new Error('敌方坦克生命值应该是 1');
  if (enemy.shootCooldown !== 1500) throw new Error('射击冷却时间不正确');
  if (enemy.color !== '#FF6B6B') throw new Error('敌方坦克颜色不正确');
  if (enemy.aiState !== 'patrol') throw new Error('AI 状态应该是 patrol');
});

// 碰撞检测测试
runner.test('Collision.rectIntersect 应该正确检测矩形碰撞', () => {
  const r1 = { x: 0, y: 0, width: 10, height: 10 };
  const r2 = { x: 5, y: 5, width: 10, height: 10 };
  const r3 = { x: 20, y: 20, width: 10, height: 10 };

  if (!Collision.rectIntersect(r1, r2)) throw new Error('应该检测到碰撞');
  if (Collision.rectIntersect(r1, r3)) throw new Error('不应该检测到碰撞');
});

// 坦克碰撞检测测试
runner.test('Collision.checkTankCollision 应该正确检测坦克碰撞', () => {
  const tank1 = new Tank(0, 0);
  const tank2 = new Tank(20, 20);
  const tank3 = new Tank(100, 100);

  if (!Collision.checkTankCollision(tank1, tank2)) throw new Error('应该检测到碰撞');
  if (Collision.checkTankCollision(tank1, tank3)) throw new Error('不应该检测到碰撞');
});

// 地图测试
runner.test('GameMap 应该正确创建和管理地图', () => {
  const map = new GameMap(20, 15);

  if (map.width !== 20) throw new Error('地图宽度不正确');
  if (map.height !== 15) throw new Error('地图高度不正确');

  // 测试 getTile
  const tile = map.getTile(0, 0);
  if (typeof tile !== 'number') throw new Error('getTile 应该返回数字');

  // 测试 setTile
  map.setTile(5, 5, TILE_TYPE.BRICK);
  if (map.getTile(5, 5) !== TILE_TYPE.BRICK) throw new Error('setTile 不工作');
});

// 坦克伤害测试
runner.test('Tank.takeDamage 应该正确处理伤害', () => {
  const tank = new Tank(0, 0);
  tank.hp = 2;

  const destroyed1 = tank.takeDamage();
  if (destroyed1 !== false) throw new Error('不应该被摧毁');
  if (tank.hp !== 1) throw new Error('生命值应该是 1');

  const destroyed2 = tank.takeDamage();
  if (destroyed2 !== true) throw new Error('应该被摧毁');
  if (tank.active !== false) throw new Error('坦克应该是非活跃状态');
});

// 边界测试
runner.test('坦克移动应该遵守边界限制', () => {
  const map = new GameMap(20, 15);
  const tank = new Tank(0, 0);

  // 尝试向左移动（应该在边界处停止）
  const prevX = tank.x;
  tank.move(DIRECTION.LEFT, map);
  if (tank.x !== 0) throw new Error('坦克不应该移出左边界');

  // 尝试向上移动（应该在边界处停止）
  tank.move(DIRECTION.UP, map);
  if (tank.y !== 0) throw new Error('坦克不应该移出上边界');
});

// 射击冷却测试
runner.test('坦克射击应该遵守冷却时间', () => {
  const tank = new Tank(0, 0);
  const pool = new ObjectPool(
    () => new Bullet(),
    (b) => b.reset(),
    5
  );

  const bullet1 = tank.shoot(pool);
  if (!bullet1) throw new Error('第一次射击应该成功');

  const bullet2 = tank.shoot(pool);
  if (bullet2) throw new Error('冷却期内不应该能射击');
});

// 运行所有测试
runner.run();
