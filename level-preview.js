/**
 * Battle City 关卡预览和测试工具
 * 用于查看关卡地图、统计信息和测试关卡平衡性
 */

import { LEVELS, LevelManager, getLevelMiniMap, createDifficultySelection } from './levels.js';

// ==================== 关卡预览工具 ====================

class LevelPreviewTool {
  constructor() {
    this.manager = new LevelManager();
  }
  
  // 显示关卡信息
  showLevelInfo(levelNum) {
    const level = this.manager.getLevel(levelNum);
    const preview = this.manager.getLevelPreview(levelNum);
    
    console.log('\n' + '='.repeat(60));
    console.log(`🎮 关卡 ${level.level}: ${level.name}`);
    console.log('='.repeat(60));
    console.log(`📊 难度: ${'⭐'.repeat(level.difficulty)} (${level.difficulty}/5)`);
    console.log(`👾 敌人数量: ${level.enemyCount}`);
    console.log(`🎯 敌人类型: ${level.enemyTypes.join(', ')}`);
    console.log(`❤️  玩家生命: ${level.playerLives}`);
    console.log(`⏱️  时间限制: ${level.timeLimit ? level.timeLimit + '秒' : '无限制'}`);
    console.log(`🛡️  基地保护: ${level.baseProtected ? '有' : '无'}`);
    console.log(`🏷️  特殊功能: ${level.specialFeatures.length > 0 ? level.specialFeatures.join(', ') : '无'}`);
    console.log(`📖 描述: ${level.description}`);
    console.log(`🔓 状态: ${preview.isUnlocked ? '已解锁' : '未解锁'} | ${preview.isCompleted ? '✅ 已完成' : '⬜ 未完成'}`);
    console.log('='.repeat(60) + '\n');
  }
  
  // 显示迷你地图（文本版）
  showMiniMap(levelNum) {
    const miniMap = getLevelMiniMap(levelNum);
    const level = this.manager.getLevel(levelNum);
    
    console.log(`\n🗺️  关卡 ${level.level} "${level.name}" - 迷你地图\n`);
    
    const symbols = {
      0: '  ', // 空地
      1: '██', // 砖块
      2: '▓▓', // 钢块
      3: '░░', // 草地
      4: '~~', // 水域
      9: '🏠'  // 基地
    };
    
    const legend = [
      '[空地]  ',
      '[砖块] ██',
      '[钢块] ▓▓',
      '[草地] ░░',
      '[水域] ~~',
      '[基地] 🏠'
    ];
    
    miniMap.forEach((row, i) => {
      let line = '';
      row.forEach(cell => {
        line += symbols[cell] || '??';
      });
      console.log(line);
    });
    
    console.log('\n图例:');
    console.log('  ' + symbols[0] + ' = 空地');
    console.log('  ' + symbols[1] + ' = 砖块（可破坏）');
    console.log('  ' + symbols[2] + ' = 钢块（不可破坏）');
    console.log('  ' + symbols[3] + ' = 草地（可穿过）');
    console.log('  ' + symbols[4] + ' = 水域（不可穿过）');
    console.log('  ' + symbols[9] + ' = 基地\n');
  }
  
  // 显示所有关卡概览
  showAllLevelsOverview() {
    console.log('\n' + '🎮'.repeat(30));
    console.log('\n        Battle City 关卡系统概览\n');
    console.log('🎮'.repeat(30) + '\n');
    
    const difficulties = createDifficultySelection();
    
    Object.entries(difficulties).forEach(([key, diff]) => {
      console.log(`\n${diff.name} (${'⭐'.repeat(diff.stars)})`);
      console.log('─'.repeat(60));
      console.log(`描述: ${diff.description}`);
      console.log(`关卡数: ${diff.levels.length}`);
      console.log('\n关卡列表:');
      
      diff.levels.forEach(level => {
        const status = this.manager.getLevelPreview(level.level);
        const completed = status.isCompleted ? ' ✅' : ' ⬜';
        console.log(`  ${completed} Level ${level.level}: ${level.name}`);
      });
    });
    
    console.log('\n' + '='.repeat(60) + '\n');
  }
  
  // 显示关卡统计
  showLevelStats() {
    const stats = this.manager.getDifficultyStats();
    
    console.log('\n📊 关卡完成统计\n');
    console.log('─'.repeat(50));
    
    const difficulties = [
      { key: 'easy', name: '简单', color: '\x1b[32m' },
      { key: 'medium', name: '中等', color: '\x1b[34m' },
      { key: 'hard', name: '困难', color: '\x1b[33m' },
      { key: 'expert', name: '专家', color: '\x1b[31m' }
    ];
    
    let totalCompleted = 0;
    let totalLevels = 0;
    
    difficulties.forEach(diff => {
      const stat = stats[diff.key];
      const percentage = Math.round((stat.completed / stat.total) * 100);
      const bar = '█'.repeat(Math.floor(percentage / 5)) + '░'.repeat(20 - Math.floor(percentage / 5));
      
      console.log(`\n${diff.color}${diff.name}\x1b[0m`);
      console.log(`  进度: [${bar}] ${percentage}%`);
      console.log(`  完成: ${stat.completed}/${stat.total}`);
      
      totalCompleted += stat.completed;
      totalLevels += stat.total;
    });
    
    const totalPercentage = Math.round((totalCompleted / totalLevels) * 100);
    const totalBar = '█'.repeat(Math.floor(totalPercentage / 5)) + '░'.repeat(20 - Math.floor(totalPercentage / 5));
    
    console.log('\n─'.repeat(50));
    console.log(`\n🏆 总进度: [${totalBar}] ${totalPercentage}% (${totalCompleted}/${totalLevels})\n`);
  }
  
  // 分析关卡平衡性
  analyzeLevelBalance(levelNum) {
    const level = this.manager.getLevel(levelNum);
    
    console.log(`\n🔍 关卡 ${level.level} "${level.name}" - 平衡性分析\n`);
    console.log('─'.repeat(60));
    
    // 计算地图复杂度
    const map = level.mapData;
    let brickCount = 0;
    let steelCount = 0;
    let grassCount = 0;
    let waterCount = 0;
    
    for (let i = 0; i < 26; i++) {
      for (let j = 0; j < 26; j++) {
        switch(map[i][j]) {
          case 1: brickCount++; break;
          case 2: steelCount++; break;
          case 3: grassCount++; break;
          case 4: waterCount++; break;
        }
      }
    }
    
    const totalCells = 26 * 26;
    const obstacleDensity = ((brickCount + steelCount + waterCount) / totalCells * 100).toFixed(1);
    
    console.log('\n📈 地图统计:');
    console.log(`  砖块数量: ${brickCount} (${(brickCount/totalCells*100).toFixed(1)}%)`);
    console.log(`  钢块数量: ${steelCount} (${(steelCount/totalCells*100).toFixed(1)}%)`);
    console.log(`  草地数量: ${grassCount} (${(grassCount/totalCells*100).toFixed(1)}%)`);
    console.log(`  水域数量: ${waterCount} (${(waterCount/totalCells*100).toFixed(1)}%)`);
    console.log(`  障碍密度: ${obstacleDensity}%`);
    
    // 计算敌人威胁值
    const threatValues = {
      normal: 1,
      fast: 2,
      heavy: 3,
      smart: 4
    };
    
    let totalThreat = 0;
    level.enemyTypes.forEach(type => {
      totalThreat += threatValues[type];
    });
    
    const avgThreat = (totalThreat / level.enemyTypes.length).toFixed(1);
    const threatScore = (level.enemyCount * avgThreat).toFixed(0);
    
    console.log('\n⚔️  敌人威胁分析:');
    console.log(`  敌人总数: ${level.enemyCount}`);
    console.log(`  敌人类型: ${level.enemyTypes.join(', ')}`);
    console.log(`  平均威胁值: ${avgThreat}`);
    console.log(`  总威胁分数: ${threatScore}`);
    
    // 计算难度评分
    let difficultyScore = 0;
    difficultyScore += level.enemyCount * 2;
    difficultyScore += totalThreat * 3;
    difficultyScore += obstacleDensity * 0.5;
    if (!level.baseProtected) difficultyScore += 10;
    if (level.timeLimit) difficultyScore += 5;
    if (level.playerLives === 1) difficultyScore += 15;
    
    const maxScore = 150; // 估算的最大分数
    const calculatedDifficulty = Math.min(5, Math.ceil((difficultyScore / maxScore) * 5));
    
    console.log('\n🎯 难度评估:');
    console.log(`  设计难度: ${'⭐'.repeat(level.difficulty)} (${level.difficulty}/5)`);
    console.log(`  计算难度: ${'⭐'.repeat(calculatedDifficulty)} (${calculatedDifficulty}/5)`);
    console.log(`  难度评分: ${difficultyScore.toFixed(0)}/${maxScore}`);
    
    // 平衡性建议
    console.log('\n💡 平衡性建议:');
    if (calculatedDifficulty > level.difficulty) {
      console.log('  ⚠️  关卡可能比设计难度更难，建议调整');
    } else if (calculatedDifficulty < level.difficulty - 1) {
      console.log('  ⚠️  关卡可能比设计难度更简单，建议调整');
    } else {
      console.log('  ✅ 难度平衡良好');
    }
    
    if (obstacleDensity > 40) {
      console.log('  ⚠️  障碍密度过高，可能影响游戏流畅度');
    }
    
    if (level.enemyCount > 20 && level.playerLives === 1) {
      console.log('  ⚠️  敌人过多且只有1条命，难度极高');
    }
    
    console.log('\n' + '─'.repeat(60) + '\n');
  }
  
  // 批量分析所有关卡
  analyzeAllLevels() {
    console.log('\n🔍 批量关卡分析\n');
    console.log('='.repeat(80));
    
    let balanceIssues = [];
    
    LEVELS.forEach(level => {
      this.manager.getLevel(level.level); // 确保地图已生成
      
      const map = level.mapData;
      let obstacleCount = 0;
      
      for (let i = 0; i < 26; i++) {
        for (let j = 0; j < 26; j++) {
          if ([1, 2, 4].includes(map[i][j])) {
            obstacleCount++;
          }
        }
      }
      
      const threatValues = { normal: 1, fast: 2, heavy: 3, smart: 4 };
      let totalThreat = 0;
      level.enemyTypes.forEach(type => totalThreat += threatValues[type]);
      
      let difficultyScore = 0;
      difficultyScore += level.enemyCount * 2;
      difficultyScore += totalThreat * 3;
      difficultyScore += (obstacleCount / (26 * 26)) * 50;
      if (!level.baseProtected) difficultyScore += 10;
      if (level.timeLimit) difficultyScore += 5;
      if (level.playerLives === 1) difficultyScore += 15;
      
      const calculatedDifficulty = Math.min(5, Math.ceil((difficultyScore / 150) * 5));
      
      if (Math.abs(calculatedDifficulty - level.difficulty) > 1) {
        balanceIssues.push({
          level: level.level,
          name: level.name,
          design: level.difficulty,
          calculated: calculatedDifficulty,
          score: difficultyScore.toFixed(0)
        });
      }
    });
    
    if (balanceIssues.length === 0) {
      console.log('✅ 所有关卡难度平衡良好！');
    } else {
      console.log(`⚠️  发现 ${balanceIssues.length} 个关卡可能存在平衡问题:\n`);
      
      balanceIssues.forEach(issue => {
        console.log(`  Level ${issue.level}: "${issue.name}"`);
        console.log(`    设计难度: ${issue.design} | 计算难度: ${issue.calculated} | 评分: ${issue.score}`);
      });
    }
    
    console.log('\n' + '='.repeat(80) + '\n');
  }
  
  // 生成关卡报告
  generateReport() {
    console.log('\n📄 Battle City 关卡系统报告\n');
    console.log('='.repeat(80));
    console.log(`生成时间: ${new Date().toLocaleString()}`);
    console.log(`总关卡数: ${LEVELS.length}`);
    console.log(`地图尺寸: 26x26`);
    console.log('='.repeat(80) + '\n');
    
    // 难度分布
    const difficultyCount = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    LEVELS.forEach(l => difficultyCount[l.difficulty]++);
    
    console.log('📊 难度分布:');
    Object.entries(difficultyCount).forEach(([diff, count]) => {
      console.log(`  ${diff} 星: ${count} 个关卡`);
    });
    
    // 敌人类型统计
    let enemyTypeCount = { normal: 0, fast: 0, heavy: 0, smart: 0 };
    LEVELS.forEach(l => {
      l.enemyTypes.forEach(t => enemyTypeCount[t]++);
    });
    
    console.log('\n👾 敌人类型出现次数:');
    Object.entries(enemyTypeCount).forEach(([type, count]) => {
      console.log(`  ${type}: ${count} 次`);
    });
    
    // 特殊功能统计
    let featureCount = {};
    LEVELS.forEach(l => {
      l.specialFeatures.forEach(f => {
        featureCount[f] = (featureCount[f] || 0) + 1;
      });
    });
    
    console.log('\n🏷️  特殊功能使用次数:');
    Object.entries(featureCount).forEach(([feature, count]) => {
      console.log(`  ${feature}: ${count} 次`);
    });
    
    // 时间限制统计
    const timeLimitedLevels = LEVELS.filter(l => l.timeLimit !== null);
    console.log(`\n⏱️  时间限制关卡: ${timeLimitedLevels.length} 个`);
    
    // 基地保护统计
    const protectedLevels = LEVELS.filter(l => l.baseProtected);
    console.log(`🛡️  基地保护关卡: ${protectedLevels.length} 个`);
    
    // 生命值统计
    const oneLifeLevels = LEVELS.filter(l => l.playerLives === 1);
    const threeLifeLevels = LEVELS.filter(l => l.playerLives === 3);
    console.log(`\n❤️  1条命关卡: ${oneLifeLevels.length} 个`);
    console.log(`❤️  3条命关卡: ${threeLifeLevels.length} 个`);
    
    console.log('\n' + '='.repeat(80) + '\n');
  }
}

// ==================== 命令行界面 ====================

function runCLI() {
  const tool = new LevelPreviewTool();
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log(`
🎮 Battle City 关卡预览工具

用法:
  node level-preview.js [命令] [参数]

命令:
  overview              显示所有关卡概览
  level <编号>          显示指定关卡信息
  map <编号>            显示指定关卡地图
  stats                 显示关卡统计
  analyze <编号>        分析指定关卡平衡性
  analyze-all           分析所有关卡
  report                生成完整报告

示例:
  node level-preview.js overview
  node level-preview.js level 5
  node level-preview.js map 10
  node level-preview.js stats
  node level-preview.js analyze 1
  node level-preview.js analyze-all
  node level-preview.js report
    `);
    return;
  }
  
  const command = args[0];
  const param = args[1];
  
  switch(command) {
    case 'overview':
      tool.showAllLevelsOverview();
      break;
      
    case 'level':
      if (!param) {
        console.error('❌ 请指定关卡编号');
        return;
      }
      tool.showLevelInfo(parseInt(param));
      break;
      
    case 'map':
      if (!param) {
        console.error('❌ 请指定关卡编号');
        return;
      }
      tool.showMiniMap(parseInt(param));
      break;
      
    case 'stats':
      tool.showLevelStats();
      break;
      
    case 'analyze':
      if (!param) {
        console.error('❌ 请指定关卡编号');
        return;
      }
      tool.analyzeLevelBalance(parseInt(param));
      break;
      
    case 'analyze-all':
      tool.analyzeAllLevels();
      break;
      
    case 'report':
      tool.generateReport();
      break;
      
    default:
      console.error(`❌ 未知命令: ${command}`);
      console.log('运行 "node level-preview.js" 查看帮助');
  }
}

// 如果直接运行此文件，执行CLI
if (import.meta.url === `file://${process.argv[1]}`) {
  runCLI();
}

export { LevelPreviewTool };
