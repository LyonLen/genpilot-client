import type { genpilot } from '@/types/proto/static/bundle';

// 使用protobuf生成的类型
function processUser(userData: genpilot.common.IUser): void {
  console.log(`Processing user: ${userData.username}`);
  console.log(`User role: ${userData.role}`);
  
  // 安全访问可选字段
  if (userData.preferences?.theme) {
    console.log(`User theme preference: ${userData.preferences.theme}`);
  }
}

// 创建符合protobuf类型的用户对象
const sampleUser: genpilot.common.IUser = {
  id: '123',
  username: 'testuser',
  email: 'test@example.com',
  avatar: 'https://example.com/avatar.png',
  role: 'user',
  preferences: {
    theme: 'dark',
    notificationsEnabled: true
  }
};

// 导出示例函数用于展示
function demonstrateProtoUsage(): void {
  console.log('\n--- Demonstrating protobuf TypeScript usage ---');
  processUser(sampleUser);
  console.log('TypeScript will enforce all fields match the protobuf definition.');
}

export { demonstrateProtoUsage, type genpilot as GenPilotProto };
