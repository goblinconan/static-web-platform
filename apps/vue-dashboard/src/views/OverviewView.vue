<script setup lang="ts">
import { computed } from 'vue';
import { useOrdersStore } from '../stores/orders';

const orders = useOrdersStore();

const stats = computed(() => [
  { label: '今日订单', value: '1,284', trend: 12.4 },
  { label: '今日成交额', value: '¥286,430', trend: 8.1 },
  { label: '新增客户', value: '96', trend: 4.7 },
  { label: '待发货订单', value: String(orders.pendingCount), trend: -2.3 },
]);

const trend = [
  { label: '周一', ratio: 42 },
  { label: '周二', ratio: 58 },
  { label: '周三', ratio: 36 },
  { label: '周四', ratio: 74 },
  { label: '周五', ratio: 62 },
  { label: '周六', ratio: 88 },
  { label: '周日', ratio: 70 },
];

const todos = [
  { title: '3 笔订单等待发货', owner: '仓储组', type: 'warning' as const, label: '待发货' },
  { title: '本周结算单待复核', owner: '财务组', type: 'primary' as const, label: '待复核' },
  { title: '2 个客户退款申请', owner: '客服组', type: 'danger' as const, label: '退款' },
  { title: '新版落地页素材待确认', owner: '市场组', type: 'info' as const, label: '待确认' },
];

const goals = [
  { label: '月度 GMV（¥1,000,000）', value: 68 },
  { label: '新客转化率（目标 4.5%）', value: 54 },
  { label: '履约时效（目标 24h）', value: 82 },
];
</script>

<template>
  <div class="space-y-5">
    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article
        v-for="stat in stats"
        :key="stat.label"
        class="rounded-xl border border-line bg-surface p-5 shadow-card"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="text-sm text-faint">{{ stat.label }}</span>
          <el-tag :type="stat.trend >= 0 ? 'success' : 'danger'" size="small" effect="plain">
            {{ stat.trend >= 0 ? '+' : '' }}{{ stat.trend }}%
          </el-tag>
        </div>
        <p class="mt-3 text-2xl font-semibold tabular-nums">{{ stat.value }}</p>
        <p class="mt-1 text-xs text-faint">较上周同期</p>
      </article>
    </section>

    <section class="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
      <div class="rounded-xl border border-line bg-surface p-5 shadow-card">
        <div class="flex items-center justify-between">
          <h2 class="text-base font-semibold">近 7 日成交趋势</h2>
          <el-tag effect="plain" size="small">GMV</el-tag>
        </div>
        <div class="mt-6 flex h-48 items-end gap-3">
          <div
            v-for="day in trend"
            :key="day.label"
            class="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <div
              class="w-full rounded-t-md bg-brand/80 transition-all hover:bg-brand"
              :style="{ height: `${day.ratio}%` }"
            />
            <span class="text-xs text-faint">{{ day.label }}</span>
          </div>
        </div>
      </div>

      <div class="rounded-xl border border-line bg-surface p-5 shadow-card">
        <h2 class="text-base font-semibold">待处理事项</h2>
        <ul class="mt-4 space-y-3">
          <li
            v-for="todo in todos"
            :key="todo.title"
            class="flex items-center gap-3 rounded-lg border border-line bg-page/60 px-3 py-3"
          >
            <el-tag :type="todo.type" size="small" effect="light">{{ todo.label }}</el-tag>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium">{{ todo.title }}</p>
              <p class="text-xs text-faint">{{ todo.owner }}</p>
            </div>
            <el-button link type="primary" size="small">去处理</el-button>
          </li>
        </ul>
      </div>
    </section>

    <section class="rounded-xl border border-line bg-surface p-5 shadow-card">
      <h2 class="text-base font-semibold">团队目标</h2>
      <div class="mt-5 grid gap-5 md:grid-cols-3">
        <div v-for="goal in goals" :key="goal.label">
          <p class="mb-2 text-sm text-subtle">{{ goal.label }}</p>
          <el-progress :percentage="goal.value" :stroke-width="10" />
        </div>
      </div>
    </section>
  </div>
</template>
