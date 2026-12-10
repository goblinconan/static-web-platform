<script setup lang="ts">
import { Lock, User } from '@element-plus/icons-vue';
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const formRef = ref<FormInstance>();
const loading = ref(false);
const error = ref('');

const form = reactive({
  username: 'admin',
  password: 'admin123',
});

const rules: FormRules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
};

async function submit() {
  if (!formRef.value || loading.value) {
    return;
  }

  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    return;
  }

  loading.value = true;
  error.value = '';

  window.setTimeout(() => {
    loading.value = false;
    if (!auth.login(form.username, form.password)) {
      error.value = '账号或密码不正确，请使用演示账号 admin / admin123';
      return;
    }

    ElMessage.success('登录成功，欢迎回来');
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/overview';
    router.replace(redirect);
  }, 300);
}
</script>

<template>
  <div class="grid min-h-screen place-items-center bg-page px-4 py-10">
    <div class="w-full max-w-md rounded-2xl border border-line bg-surface p-8 shadow-card">
      <div class="mb-7 flex items-center gap-3">
        <span
          class="grid size-11 place-items-center rounded-xl bg-brand text-lg font-bold text-white"
        >
          N
        </span>
        <div>
          <h1 class="text-xl font-semibold">Nova 运营台</h1>
          <p class="text-sm text-faint">Vue 3 + Element Plus 内部系统模板</p>
        </div>
      </div>

      <el-alert
        title="演示账号：admin / admin123"
        type="info"
        :closable="false"
        class="mb-5"
        show-icon
      />

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
        @submit.prevent="submit"
      >
        <el-form-item label="账号" prop="username">
          <el-input
            v-model="form.username"
            placeholder="请输入账号"
            size="large"
            :prefix-icon="User"
          />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            show-password
            placeholder="请输入密码"
            size="large"
            :prefix-icon="Lock"
            @keyup.enter="submit"
          />
        </el-form-item>

        <el-alert v-if="error" :title="error" type="error" :closable="false" class="mb-4" />

        <el-button type="primary" size="large" class="w-full" :loading="loading" @click="submit">
          登录
        </el-button>
      </el-form>

      <p class="mt-6 text-center text-xs text-faint">本模板仅用于内部演示，不连接真实后端</p>
    </div>
  </div>
</template>
