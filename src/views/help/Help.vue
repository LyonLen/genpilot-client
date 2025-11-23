<template>
  <div class="help-container">
    <h2 class="page-title">帮助中心</h2>
    
    <!-- 帮助中心导航 -->
    <div class="help-navigation">
      <el-tabs v-model="activeTab" type="border-card" class="help-tabs">
        <el-tab-pane label="常见问题" name="faq">
          <el-collapse v-model="activeFaqNames" class="faq-collapse">
            <el-collapse-item v-for="faq in faqs" :key="faq.id" :title="faq.question" :name="`faq-${faq.id}`">
              <div class="faq-answer">
                <p>{{ faq.answer }}</p>
                <div class="faq-feedback">
                  <div class="feedback-label">这个回答有帮助吗？</div>
                  <div class="feedback-buttons">
                    <el-button type="text" size="small" @click="giveFeedback(faq.id, true)">
                      <el-icon><Goods /></el-icon>
                      有帮助
                    </el-button>
                    <el-button type="text" size="small" @click="giveFeedback(faq.id, false)">
                      <el-icon><CircleClose /></el-icon>
                      没帮助
                    </el-button>
                  </div>
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
        </el-tab-pane>
        
        <el-tab-pane label="使用指南" name="guide">
          <el-card shadow="hover" class="guide-card">
            <div class="guide-content">
              <h3>系统使用入门</h3>
              <p>本指南将帮助您快速了解GenPilot系统的基本功能和操作流程。</p>
              
              <div class="guide-sections">
                <div class="guide-section">
                  <div class="section-number">1</div>
                  <div class="section-content">
                    <h4>登录系统</h4>
                    <p>使用您的账号密码登录系统。如果您忘记密码，可以点击"忘记密码"按钮进行密码重置。</p>
                  </div>
                </div>
                
                <div class="guide-section">
                  <div class="section-number">2</div>
                  <div class="section-content">
                    <h4>导航系统</h4>
                    <p>通过左侧侧边栏可以访问系统的各个功能模块。点击相应的菜单项即可切换到对应页面。</p>
                  </div>
                </div>
                
                <div class="guide-section">
                  <div class="section-number">3</div>
                  <div class="section-content">
                    <h4>数据操作</h4>
                    <p>在各个功能页面中，您可以进行数据的查看、添加、编辑和删除等操作。系统提供了丰富的筛选和搜索功能。</p>
                  </div>
                </div>
                
                <div class="guide-section">
                  <div class="section-number">4</div>
                  <div class="section-content">
                    <h4>系统设置</h4>
                    <p>在"系统设置"页面中，您可以配置系统的各项参数，包括基本设置、安全设置和通知设置等。</p>
                  </div>
                </div>
              </div>
            </div>
          </el-card>
          
          <el-card shadow="hover" class="guide-card">
            <template #header>
              <div class="card-header">
                <span>视频教程</span>
              </div>
            </template>
            <div class="video-tutorials">
              <div class="tutorial-item" v-for="tutorial in tutorials" :key="tutorial.id">
                <div class="tutorial-thumbnail">
                  <el-icon class="play-icon"><VideoPlay /></el-icon>
                  <div class="duration">{{ tutorial.duration }}</div>
                </div>
                <div class="tutorial-info">
                  <h4 class="tutorial-title">{{ tutorial.title }}</h4>
                  <p class="tutorial-description">{{ tutorial.description }}</p>
                </div>
              </div>
            </div>
          </el-card>
        </el-tab-pane>
        
        <el-tab-pane label="联系支持" name="contact">
          <el-card shadow="hover" class="contact-card">
            <div class="contact-content">
              <h3>获取支持</h3>
              <p>如果您在使用过程中遇到任何问题，请通过以下方式联系我们的支持团队：</p>
              
              <div class="contact-methods">
                <div class="contact-method">
                  <div class="method-icon">
                    <el-icon><Message /></el-icon>
                  </div>
                  <div class="method-info">
                    <h4>在线客服</h4>
                    <p>工作时间：周一至周五 9:00-18:00</p>
                    <el-button type="primary" size="small">立即咨询</el-button>
                  </div>
                </div>
                
                <div class="contact-method">
                  <div class="method-icon">
                    <el-icon><Phone /></el-icon>
                  </div>
                  <div class="method-info">
                    <h4>电话支持</h4>
                    <p>400-123-4567</p>
                    <p>工作时间：周一至周日 8:00-20:00</p>
                  </div>
                </div>
                
                <div class="contact-method">
                  <div class="method-icon">
                    <el-icon><Mail /></el-icon>
                  </div>
                  <div class="method-info">
                    <h4>邮件支持</h4>
                    <p>support@genpilot.com</p>
                    <p>我们将在24小时内回复您</p>
                  </div>
                </div>
              </div>
              
              <el-divider></el-divider>
              
              <div class="support-form">
                <h3>提交问题</h3>
                <el-form label-width="120px" :model="supportForm">
                  <el-form-item label="您的姓名">
                    <el-input v-model="supportForm.name" placeholder="请输入您的姓名"></el-input>
                  </el-form-item>
                  
                  <el-form-item label="联系邮箱">
                    <el-input v-model="supportForm.email" placeholder="请输入您的邮箱"></el-input>
                  </el-form-item>
                  
                  <el-form-item label="问题类型">
                    <el-select v-model="supportForm.type" placeholder="请选择问题类型">
                      <el-option label="功能咨询" value="consultation"></el-option>
                      <el-option label="技术问题" value="technical"></el-option>
                      <el-option label="功能建议" value="suggestion"></el-option>
                      <el-option label="其他问题" value="other"></el-option>
                    </el-select>
                  </el-form-item>
                  
                  <el-form-item label="问题描述">
                    <el-input
                      v-model="supportForm.description"
                      type="textarea"
                      placeholder="请详细描述您遇到的问题"
                      :rows="4"
                    ></el-input>
                  </el-form-item>
                  
                  <el-form-item label="上传附件">
                    <el-upload
                      class="upload-demo"
                      drag
                      action="#"
                      multiple
                    >
                      <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
                      <div class="el-upload__text">点击或拖拽文件到此区域上传</div>
                      <template #tip>
                        <div class="el-upload__tip">
                          支持jpg/png/gif/pdf格式，单个文件不超过5MB
                        </div>
                      </template>
                    </el-upload>
                  </el-form-item>
                  
                  <el-form-item>
                    <el-button type="primary" @click="submitSupportForm">提交</el-button>
                    <el-button @click="resetSupportForm">重置</el-button>
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </el-card>
        </el-tab-pane>
        
        <el-tab-pane label="关于我们" name="about">
          <el-card shadow="hover" class="about-card">
            <div class="about-content">
              <h3>关于GenPilot</h3>
              <p>GenPilot是一家专注于企业级管理系统开发的科技公司，致力于为企业提供高效、稳定、安全的数字化解决方案。</p>
              
              <div class="company-info">
                <div class="info-item">
                  <div class="info-label">公司名称:</div>
                  <div class="info-value">GenPilot科技有限公司</div>
                </div>
                
                <div class="info-item">
                  <div class="info-label">成立时间:</div>
                  <div class="info-value">2018年</div>
                </div>
                
                <div class="info-item">
                  <div class="info-label">总部地址:</div>
                  <div class="info-value">北京市海淀区中关村科技园区</div>
                </div>
                
                <div class="info-item">
                  <div class="info-label">公司愿景:</div>
                  <div class="info-value">成为企业数字化转型的最佳合作伙伴</div>
                </div>
              </div>
              
              <el-divider></el-divider>
              
              <div class="team-info">
                <h4>我们的团队</h4>
                <p>GenPilot拥有一支由资深工程师、设计师和产品经理组成的专业团队，团队成员均来自国内外知名企业和高校，具有丰富的行业经验。</p>
              </div>
              
              <el-divider></el-divider>
              
              <div class="partners">
                <h4>合作伙伴</h4>
                <div class="partner-logos">
                  <div class="partner-logo" v-for="i in 5" :key="i">合作伙伴 {{ i }}</div>
                </div>
              </div>
            </div>
          </el-card>
        </el-tab-pane>
      </el-tabs>
    </div>
    
    <!-- 反馈卡片 -->
    <el-card shadow="hover" class="feedback-card">
      <div class="feedback-content">
        <h4>您对我们的帮助中心满意吗？</h4>
        <p>您的反馈对我们非常重要，有助于我们不断改进服务质量。</p>
        <div class="feedback-actions">
          <el-rate v-model="satisfactionRating" show-text></el-rate>
          <el-button type="primary" @click="submitFeedback">提交反馈</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Goods, CircleClose, VideoPlay, Message, Phone, Message as Mail, UploadFilled } from '@element-plus/icons-vue'

// 当前激活的标签页
const activeTab = ref('faq')

// 常见问题数据
const faqs = ref([
  {
    id: 1,
    question: '如何重置我的密码？',
    answer: '您可以在登录页面点击"忘记密码"按钮，然后按照提示输入您的注册邮箱，我们会发送密码重置链接到您的邮箱。点击链接后，您可以设置新的密码。'
  },
  {
    id: 2,
    question: '如何更改我的个人资料？',
    answer: '登录系统后，点击右上角的头像，选择"个人中心"，然后在个人资料页面可以修改您的个人信息，包括姓名、邮箱、头像等。'
  },
  {
    id: 3,
    question: '系统支持哪些浏览器？',
    answer: '我们的系统支持最新版本的Chrome、Firefox、Safari和Edge浏览器。为了获得最佳体验，建议您使用最新版本的Chrome浏览器。'
  },
  {
    id: 4,
    question: '如何联系技术支持？',
    answer: '您可以通过以下方式联系我们的技术支持团队：1. 在帮助中心的"联系支持"页面提交问题；2. 发送邮件到support@genpilot.com；3. 拨打客服电话400-123-4567。'
  },
  {
    id: 5,
    question: '系统多久备份一次数据？',
    answer: '我们的系统采用多重备份策略，关键数据每小时备份一次，完整数据每天凌晨自动备份。所有备份数据均存储在多个安全的服务器上，确保数据的安全性和可恢复性。'
  }
])

// 活跃的FAQ项
const activeFaqNames = ref(['faq-1'])

// 视频教程数据
const tutorials = ref([
  {
    id: 1,
    title: '系统快速入门',
    description: '了解系统的基本功能和操作流程',
    duration: '05:23'
  },
  {
    id: 2,
    title: '用户管理功能详解',
    description: '学习如何添加、编辑和管理用户',
    duration: '08:45'
  },
  {
    id: 3,
    title: '数据报表生成指南',
    description: '掌握如何生成和导出数据报表',
    duration: '10:32'
  }
])

// 满意度评分
const satisfactionRating = ref(4)

// 支持表单
const supportForm = reactive({
  name: '',
  email: '',
  type: '',
  description: ''
})

// 提交FAQ反馈
const giveFeedback = (faqId: number, isHelpful: boolean) => {
  console.log(`FAQ ${faqId} 反馈: ${isHelpful ? '有帮助' : '没帮助'}`)
  alert('感谢您的反馈！')
}

// 提交支持表单
const submitSupportForm = () => {
  console.log('提交支持表单', supportForm)
  alert('问题提交成功，我们将尽快处理您的问题！')
  resetSupportForm()
}

// 重置支持表单
const resetSupportForm = () => {
  supportForm.name = ''
  supportForm.email = ''
  supportForm.type = ''
  supportForm.description = ''
}

// 提交整体反馈
const submitFeedback = () => {
  console.log('提交满意度反馈', { rating: satisfactionRating.value })
  alert('感谢您的反馈！我们将不断改进服务质量。')
}
</script>

<style scoped>
.help-container {
  padding: 0;
}

.page-title {
  margin: 0 0 20px 0;
  font-size: 24px;
  font-weight: 500;
  color: #2a3042;
}

.help-tabs {
  margin-bottom: 20px;
}

.faq-collapse {
  --el-collapse-header-bg-color: #f8f9fa;
  --el-collapse-header-font-size: 16px;
  --el-collapse-content-bg-color: #ffffff;
}

.faq-answer {
  padding: 10px 0;
  line-height: 1.6;
}

.faq-feedback {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #ebeef5;
}

.feedback-label {
  font-size: 14px;
  color: #606266;
  margin-bottom: 8px;
}

.feedback-buttons {
  display: flex;
  gap: 16px;
}

.guide-card {
  margin-bottom: 20px;
}

.guide-content h3 {
  margin-top: 0;
  margin-bottom: 15px;
}

.guide-sections {
  margin-top: 20px;
}

.guide-section {
  display: flex;
  gap: 20px;
  margin-bottom: 25px;
  align-items: flex-start;
}

.section-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #409eff;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 500;
  flex-shrink: 0;
}

.section-content h4 {
  margin: 0 0 8px 0;
  font-size: 16px;
}

.section-content p {
  margin: 0;
  color: #606266;
  line-height: 1.6;
}

.video-tutorials {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tutorial-item {
  display: flex;
  gap: 16px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.tutorial-item:hover {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.tutorial-thumbnail {
  width: 180px;
  height: 100px;
  background-color: #f5f7fa;
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-icon {
  font-size: 32px;
  color: #ffffff;
  opacity: 0.8;
}

.duration {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background-color: rgba(0, 0, 0, 0.6);
  color: #ffffff;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
}

.tutorial-info {
  flex: 1;
  padding: 12px;
}

.tutorial-title {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 500;
}

.tutorial-description {
  margin: 0;
  color: #606266;
  font-size: 14px;
  line-height: 1.5;
}

.contact-card {
  margin-bottom: 20px;
}

.contact-methods {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.contact-method {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.method-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: #409eff;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.method-info h4 {
  margin: 0 0 8px 0;
  font-size: 16px;
}

.method-info p {
  margin: 0 0 5px 0;
  color: #606266;
  font-size: 14px;
}

.support-form {
  margin-top: 30px;
}

.about-card {
  background-color: #f8f9fa;
}

.about-content h3 {
  margin-top: 0;
  margin-bottom: 15px;
}

.company-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin: 20px 0;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.info-label {
  font-weight: 500;
  color: #606266;
}

.info-value {
  color: #2a3042;
}

.team-info,
.partners {
  margin: 20px 0;
}

.team-info h4,
.partners h4 {
  margin: 0 0 10px 0;
}

.team-info p {
  margin: 0;
  color: #606266;
  line-height: 1.6;
}

.partner-logos {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.partner-logo {
  width: 120px;
  height: 60px;
  background-color: #ffffff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #606266;
}

.feedback-card {
  margin-top: 30px;
  background-color: #ecf5ff;
  border-color: #91d5ff;
}

.feedback-content {
  text-align: center;
  padding: 20px;
}

.feedback-content h4 {
  margin: 0 0 10px 0;
}

.feedback-content p {
  margin: 0 0 20px 0;
  color: #606266;
}

.feedback-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

@media (max-width: 768px) {
  .guide-section {
    flex-direction: column;
    gap: 10px;
  }
  
  .tutorial-item {
    flex-direction: column;
  }
  
  .tutorial-thumbnail {
    width: 100%;
  }
  
  .contact-methods {
    grid-template-columns: 1fr;
  }
  
  .company-info {
    grid-template-columns: 1fr;
  }
}
</style>