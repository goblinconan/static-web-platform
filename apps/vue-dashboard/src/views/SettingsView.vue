<script setup lang="ts">
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';
import { reactive, ref } from 'vue';
import { useSettingsStore } from '../stores/settings';
import { useThemeStore, type ThemeMode } from '../stores/theme';

const settings = useSettingsStore();
const theme = useThemeStore();

const formRef = ref<FormInstance>();
const form = reactive({
  siteName: settings.siteName,
  supportEmail: settings.supportEmail,
  pageSize: settings.pageSize,
  emailNotify: settings.emailNotify,
  weeklyReport: settings.weeklyReport,
});

const rules: FormRules = {
  siteName: [{ required: true, message: '请输入站点名称', trigger: 'blur' }],
  supportEmail: [
    { required: true, message: '请输入客服邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' },
  ],
};

async function save() {
  if (!formRef.value) {
    return;
  }

  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    return;
  }

  settings.save({ ...form });
  ElMessage.success('设置已保存（本地持久化）');
}

function restore() {
  settings.reset();
  Object.assign(form, {
    siteName: settings.siteName,
    supportEmail: settings.supportEmail,
    pageSize: settings.pageSize,
    emailNotify: settings.emailNotify,
    weeklyReport: settings.weeklyReport,
  });
  ElMessage.info('已恢复默认设置');
}

function updateTheme(value: string | number | boolean | undefined) {
  theme.setMode(value === 'dark' ? ('dark' satisfies ThemeMode) : 'light');
}
</script>

<template>
  <div class="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
    <div class="rounded-xl border border-line bg-surface p-5 shadow-card">
      <h2 class="text-base font-semibold">站点设置</h2>
      <p class="mt-1 text-sm text-faint">以下配置保存在浏览器本地，刷新后仍然有效。</p>

      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px" class="mt-6">
        <el-form-item label="站点名称" prop="siteName">
          <el-input v-model="form.siteName" placeholder="请输入站点名称" />
        </el-form-item>
        <el-form-item label="客服邮箱" prop="supportEmail">
          <el-input v-model="form.supportEmail" placeholder="请输入客服邮箱" />
        </el-form-item>
        <el-form-item label="默认分页">
          <el-select v-model="form.pageSize" class="w-40">
            <el-option :value="6" label="6 条 / 页" />
            <el-option :value="10" label="10 条 / 页" />
          </el-select>
        </el-form-item>
        <el-form-item label="邮件通知">
          <el-switch v-model="form.emailNotify" />
          <span class="ml-3 text-xs text-faint">订单状态变化时发送邮件</span>
        </el-form-item>
        <el-form-item label="周报订阅">
          <el-switch v-model="form.weeklyReport" />
          <span class="ml-3 text-xs text-faint">每周一发送经营周报</span>
        </el-form-item>
        <el-form-item label="外观主题">
          <el-radio-group :model-value="theme.mode" @update:model-value="updateTheme">
            <el-radio-button value="light">浅色</el-radio-button>
            <el-radio-button value="dark">深色</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="save">保存修改</el-button>
          <el-button @click="restore">恢复默认</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="rounded-xl border border-line bg-surface p-5 shadow-card">
      <h2 class="text-base font-semibold">版本信息</h2>
      <el-descriptions :column="1" border class="mt-4">
        <el-descriptions-item label="系统版本">v0.1.0</el-descriptions-item>
        <el-descriptions-item label="前端框架">Vue 3.5 + Element Plus 2.14</el-descriptions-item>
        <el-descriptions-item label="状态管理">Pinia 4</el-descriptions-item>
        <el-descriptions-item label="构建工具">Vite 8</el-descriptions-item>
        <el-descriptions-item label="当前账号">
          {{ settings.siteName === '' ? '未登录' : '管理员 · admin' }}
        </el-descriptions-item>
      </el-descriptions>

      <el-alert
        title="演示数据均来自本地模拟，不涉及真实业务数据。"
        type="info"
        :closable="false"
        class="mt-4"
      />
    </div>
  </div>
</template>
