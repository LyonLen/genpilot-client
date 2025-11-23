<template>
  <div class="settings-container">
    <h2 class="page-title">系统设置</h2>
    
    <!-- 设置标签页 -->
    <el-tabs v-model="activeTab" type="card" class="settings-tabs">
      <!-- 基本设置 -->
      <el-tab-pane label="基本设置" name="basic">
        <el-card shadow="hover" class="settings-card">
          <el-form label-width="120px" :model="basicSettings">
            <el-form-item label="系统名称">
              <el-input v-model="basicSettings.systemName" placeholder="请输入系统名称"></el-input>
            </el-form-item>
            
            <el-form-item label="系统描述">
              <el-input
                v-model="basicSettings.systemDescription"
                type="textarea"
                placeholder="请输入系统描述"
                :rows="3"
              ></el-input>
            </el-form-item>
            
            <el-form-item label="Logo设置">
              <div class="logo-uploader">
                <el-upload
                  class="avatar-uploader"
                  action="#"
                  :show-file-list="false"
                  :on-success="handleLogoSuccess"
                  :before-upload="beforeLogoUpload"
                >
                  <img v-if="basicSettings.logo" :src="basicSettings.logo" class="avatar" />
                  <div v-else class="avatar-uploader-icon">
                    <el-icon><Plus /></el-icon>
                    <div class="upload-text">上传Logo</div>
                  </div>
                </el-upload>
                <div class="upload-tip">建议尺寸: 200x60px</div>
              </div>
            </el-form-item>
            
            <el-form-item label="默认语言">
              <el-select v-model="basicSettings.defaultLanguage" placeholder="请选择默认语言">
                <el-option label="简体中文" value="zh-CN"></el-option>
                <el-option label="English" value="en-US"></el-option>
                <el-option label="日本語" value="ja-JP"></el-option>
                <el-option label="한국어" value="ko-KR"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="时区设置">
              <el-select v-model="basicSettings.timezone" placeholder="请选择时区">
                <el-option label="UTC+8 中国/上海" value="Asia/Shanghai"></el-option>
                <el-option label="UTC-5 美国/纽约" value="America/New_York"></el-option>
                <el-option label="UTC+0 英国/伦敦" value="Europe/London"></el-option>
                <el-option label="UTC+9 日本/东京" value="Asia/Tokyo"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="主题设置">
              <el-radio-group v-model="basicSettings.theme">
                <el-radio-button label="light">浅色主题</el-radio-button>
                <el-radio-button label="dark">深色主题</el-radio-button>
                <el-radio-button label="auto">跟随系统</el-radio-button>
              </el-radio-group>
            </el-form-item>
            
            <el-form-item label="缓存设置">
              <el-switch v-model="basicSettings.enableCache"></el-switch>
              <div class="form-item-hint">启用页面缓存以提高性能</div>
            </el-form-item>
          </el-form>
        </el-card>
      </el-tab-pane>
      
      <!-- 安全设置 -->
      <el-tab-pane label="安全设置" name="security">
        <el-card shadow="hover" class="settings-card">
          <el-form label-width="120px" :model="securitySettings">
            <el-form-item label="登录限制">
              <el-switch v-model="securitySettings.enableLoginLimit"></el-switch>
            </el-form-item>
            
            <el-form-item 
              label="失败次数限制" 
              :disabled="!securitySettings.enableLoginLimit"
            >
              <el-input-number 
                v-model="securitySettings.maxFailedAttempts" 
                :min="3" 
                :max="10"
              ></el-input-number>
              <div class="form-item-hint">超过此次数将锁定账户</div>
            </el-form-item>
            
            <el-form-item 
              label="账户锁定时间" 
              :disabled="!securitySettings.enableLoginLimit"
            >
              <el-input-number 
                v-model="securitySettings.lockoutDuration" 
                :min="5" 
                :max="120"
              ></el-input-number>
              <span class="unit">分钟</span>
            </el-form-item>
            
            <el-form-item label="密码策略">
              <el-switch v-model="securitySettings.enableStrongPassword"></el-switch>
              <div class="form-item-hint">启用强密码策略</div>
            </el-form-item>
            
            <el-form-item 
              label="密码有效期" 
              :disabled="!securitySettings.enableStrongPassword"
            >
              <el-input-number 
                v-model="securitySettings.passwordExpiryDays" 
                :min="7" 
                :max="365"
              ></el-input-number>
              <span class="unit">天</span>
            </el-form-item>
            
            <el-form-item label="IP白名单">
              <el-input
                v-model="securitySettings.ipWhitelist"
                type="textarea"
                placeholder="每行输入一个IP地址，留空表示不限制"
                :rows="4"
              ></el-input>
            </el-form-item>
            
            <el-form-item label="HTTPS强制">
              <el-switch v-model="securitySettings.forceHttps"></el-switch>
              <div class="form-item-hint">强制使用HTTPS访问系统</div>
            </el-form-item>
          </el-form>
        </el-card>
      </el-tab-pane>
      
      <!-- 通知设置 -->
      <el-tab-pane label="通知设置" name="notification">
        <el-card shadow="hover" class="settings-card">
          <el-form label-width="120px" :model="notificationSettings">
            <el-form-item label="邮件通知">
              <el-switch v-model="notificationSettings.enableEmail"></el-switch>
            </el-form-item>
            
            <el-form-item 
              label="发件人邮箱" 
              :disabled="!notificationSettings.enableEmail"
            >
              <el-input v-model="notificationSettings.senderEmail" placeholder="请输入发件人邮箱"></el-input>
            </el-form-item>
            
            <el-form-item 
              label="SMTP服务器" 
              :disabled="!notificationSettings.enableEmail"
            >
              <el-input v-model="notificationSettings.smtpServer" placeholder="请输入SMTP服务器地址"></el-input>
            </el-form-item>
            
            <el-form-item 
              label="SMTP端口" 
              :disabled="!notificationSettings.enableEmail"
            >
              <el-input-number 
                v-model="notificationSettings.smtpPort" 
                :min="1" 
                :max="65535"
              ></el-input-number>
            </el-form-item>
            
            <el-form-item 
              label="短信通知" 
              :disabled="!notificationSettings.enableEmail"
            >
              <el-switch v-model="notificationSettings.enableSms"></el-switch>
            </el-form-item>
            
            <el-form-item label="系统通知">
              <el-checkbox-group v-model="notificationSettings.systemNotifications">
                <el-checkbox label="login">登录提醒</el-checkbox>
                <el-checkbox label="operation">操作日志</el-checkbox>
                <el-checkbox label="error">错误报告</el-checkbox>
                <el-checkbox label="update">系统更新</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-form>
        </el-card>
      </el-tab-pane>
      
      <!-- 关于系统 -->
      <el-tab-pane label="关于系统" name="about">
        <el-card shadow="hover" class="settings-card about-card">
          <div class="about-content">
            <div class="system-info">
              <img src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" alt="系统Logo" class="system-logo" />
              <h3 class="system-name">GenPilot系统</h3>
              <p class="system-version">版本: v1.0.0</p>
              <p class="system-description">现代化的企业级管理系统解决方案</p>
            </div>
            
            <el-divider></el-divider>
            
            <div class="system-details">
              <div class="detail-item">
                <span class="detail-label">开发团队:</span>
                <span class="detail-value">GenPilot Team</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">官方网站:</span>
                <a href="#" class="detail-link">https://www.genpilot.com</a>
              </div>
              <div class="detail-item">
                <span class="detail-label">联系邮箱:</span>
                <a href="mailto:support@genpilot.com" class="detail-link">support@genpilot.com</a>
              </div>
              <div class="detail-item">
                <span class="detail-label">最后更新:</span>
                <span class="detail-value">2023-11-21</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">许可协议:</span>
                <span class="detail-value">MIT License</span>
              </div>
            </div>
            
            <el-divider></el-divider>
            
            <div class="dependencies">
              <h4>技术栈</h4>
              <ul class="dependency-list">
                <li>Vue.js 3.x</li>
                <li>TypeScript</li>
                <li>Element Plus</li>
                <li>Vite</li>
                <li>Vue Router</li>
              </ul>
            </div>
          </div>
        </el-card>
      </el-tab-pane>
    </el-tabs>
    
    <!-- 底部操作按钮 -->
    <div class="settings-actions">
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleSave">保存设置</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Plus } from '@element-plus/icons-vue'

// 当前激活的标签页
const activeTab = ref('basic')

// 基本设置
const basicSettings = reactive({
  systemName: 'GenPilot系统',
  systemDescription: '企业级管理系统解决方案',
  logo: '',
  defaultLanguage: 'zh-CN',
  timezone: 'Asia/Shanghai',
  theme: 'light',
  enableCache: true
})

// 安全设置
const securitySettings = reactive({
  enableLoginLimit: true,
  maxFailedAttempts: 5,
  lockoutDuration: 30,
  enableStrongPassword: true,
  passwordExpiryDays: 90,
  ipWhitelist: '',
  forceHttps: false
})

// 通知设置
const notificationSettings = reactive({
  enableEmail: true,
  senderEmail: 'system@genpilot.com',
  smtpServer: 'smtp.genpilot.com',
  smtpPort: 587,
  enableSms: false,
  systemNotifications: ['login', 'error', 'update']
})

// 处理Logo上传成功
const handleLogoSuccess = (_response: any, file: File, _fileList: File[]) => {
  // 模拟上传成功后的处理
  basicSettings.logo = URL.createObjectURL(file)
}

// 上传Logo前的验证
const beforeLogoUpload = (file: File) => {
  const isJPG = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isJPG) {
    console.error('上传头像图片只能是 JPG/PNG 格式!')
  }
  if (!isLt2M) {
    console.error('上传头像图片大小不能超过 2MB!')
  }
  return isJPG && isLt2M
}

// 保存设置
const handleSave = () => {
  // 实际项目中这里会保存设置到服务器
  console.log('保存设置', {
    basicSettings,
    securitySettings,
    notificationSettings
  })
  
  // 显示保存成功提示
  alert('设置保存成功')
}

// 取消操作
const handleCancel = () => {
  // 实际项目中这里会重置表单到上次保存的状态
  console.log('取消操作')
}
</script>

<style scoped>
.settings-container {
  padding: 0;
}

.page-title {
  margin: 0 0 20px 0;
  font-size: 24px;
  font-weight: 500;
  color: #2a3042;
}

.settings-tabs {
  margin-bottom: 20px;
}

.settings-card {
  margin-bottom: 20px;
}

.logo-uploader {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.avatar-uploader {
  width: 200px;
  height: 60px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.avatar {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.avatar-uploader-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
}

.upload-text {
  font-size: 12px;
  margin-top: 5px;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
}

.form-item-hint {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
}

.unit {
  margin-left: 10px;
  color: #606266;
}

/* 关于系统样式 */
.about-card {
  background-color: #f5f7fa;
}

.about-content {
  padding: 20px 0;
}

.system-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 20px;
}

.system-logo {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  margin-bottom: 15px;
}

.system-name {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 500;
}

.system-version,
.system-description {
  margin: 0 0 5px 0;
  color: #606266;
}

.system-details {
  margin-bottom: 20px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 8px 0;
}

.detail-label {
  font-weight: 500;
  color: #606266;
}

.detail-value {
  color: #2a3042;
}

.detail-link {
  color: #409eff;
  text-decoration: none;
}

.dependencies h4 {
  margin: 0 0 10px 0;
  font-size: 16px;
  font-weight: 500;
}

.dependency-list {
  margin: 0;
  padding-left: 20px;
  color: #606266;
}

.dependency-list li {
  margin-bottom: 5px;
}

.settings-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }
  
  .settings-actions {
    flex-direction: column;
  }
}
</style>