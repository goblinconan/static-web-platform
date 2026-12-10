<script setup lang="ts">
import {
  ArrowDown,
  DataLine,
  List,
  Menu as MenuIcon,
  Moon,
  Setting,
  Sunny,
} from '@element-plus/icons-vue';
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useThemeStore } from '../stores/theme';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const theme = useThemeStore();

const drawerOpen = ref(false);
const activeMenu = computed(() => `/${route.path.split('/')[1] ?? ''}`);

const menus = [
  { path: '/overview', label: '经营概览', icon: DataLine },
  { path: '/orders', label: '订单管理', icon: List },
  { path: '/settings', label: '系统设置', icon: Setting },
];

function onCommand(command: string | number | object) {
  if (command === 'logout') {
    auth.logout();
    router.push('/login');
  }
  if (command === 'settings') {
    router.push('/settings');
  }
}
</script>

<template>
  <div class="flex min-h-screen bg-page text-ink">
    <aside class="hidden w-60 shrink-0 flex-col border-r border-line bg-surface lg:flex">
      <router-link to="/overview" class="flex h-16 items-center gap-3 border-b border-line px-5">
        <span
          class="grid size-9 place-items-center rounded-lg bg-brand text-base font-bold text-white"
        >
          N
        </span>
        <span class="text-base font-semibold">Nova 运营台</span>
      </router-link>

      <el-menu :default-active="activeMenu" router class="flex-1 border-none px-2 py-3">
        <el-menu-item v-for="item in menus" :key="item.path" :index="item.path">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </el-menu-item>
      </el-menu>

      <div class="border-t border-line px-5 py-4 text-xs text-faint">v0.1.0 · 内部演示系统</div>
    </aside>

    <el-drawer v-model="drawerOpen" direction="ltr" size="248px" :with-header="false">
      <div class="flex h-16 items-center gap-3 border-b border-line px-4">
        <span class="grid size-9 place-items-center rounded-lg bg-brand font-bold text-white"
          >N</span
        >
        <span class="font-semibold">Nova 运营台</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        router
        class="border-none px-2 py-3"
        @select="drawerOpen = false"
      >
        <el-menu-item v-for="item in menus" :key="item.path" :index="item.path">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </el-menu-item>
      </el-menu>
    </el-drawer>

    <div class="flex min-w-0 flex-1 flex-col">
      <header
        class="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-surface/90 px-4 backdrop-blur lg:px-6"
      >
        <el-button
          class="lg:hidden"
          aria-label="打开导航"
          :icon="MenuIcon"
          circle
          @click="drawerOpen = true"
        />

        <div class="min-w-0">
          <p class="truncate text-xs text-faint">运营中心 / {{ route.meta.title }}</p>
          <h1 class="truncate text-lg font-semibold">{{ route.meta.title }}</h1>
        </div>

        <div class="ml-auto flex items-center gap-2">
          <el-button
            circle
            :aria-label="theme.mode === 'dark' ? '切换到浅色模式' : '切换到深色模式'"
            @click="theme.toggle()"
          >
            <el-icon>
              <Sunny v-if="theme.mode === 'dark'" />
              <Moon v-else />
            </el-icon>
          </el-button>

          <el-dropdown trigger="click" @command="onCommand">
            <button
              type="button"
              class="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-muted"
            >
              <el-avatar :size="30" :style="{ background: 'var(--sw-primary)', fontSize: '13px' }">
                {{ auth.user?.name.slice(0, 1) ?? 'A' }}
              </el-avatar>
              <span class="hidden text-sm text-subtle sm:inline">{{ auth.user?.name }}</span>
              <el-icon class="text-faint"><ArrowDown /></el-icon>
            </button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="settings">系统设置</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <main class="flex-1 px-4 py-5 lg:px-6 lg:py-6">
        <router-view />
      </main>
    </div>
  </div>
</template>
