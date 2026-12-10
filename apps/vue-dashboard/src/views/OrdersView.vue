<script setup lang="ts">
import { Plus, RefreshLeft, Search } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus';
import { computed, nextTick, reactive, ref, watch } from 'vue';
import { ORDER_STATUS_META, type Order, type OrderChannel, type OrderStatus } from '../data/orders';
import { useOrdersStore } from '../stores/orders';
import { useSettingsStore } from '../stores/settings';

const orders = useOrdersStore();
const settings = useSettingsStore();

const keyword = ref('');
const status = ref<'all' | OrderStatus>('all');
const page = ref(1);
const pageSize = computed(() => settings.pageSize);

const statusOptions = (Object.keys(ORDER_STATUS_META) as OrderStatus[]).map((value) => ({
  value,
  label: ORDER_STATUS_META[value].label,
}));

const filtered = computed(() =>
  orders.items.filter((order) => {
    const text = keyword.value.trim();
    const keywordHit =
      text.length === 0 ||
      order.customer.includes(text) ||
      order.id.toUpperCase().includes(text.toUpperCase());
    const statusHit = status.value === 'all' || order.status === status.value;
    return keywordHit && statusHit;
  }),
);

const paged = computed(() =>
  filtered.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value),
);

const maxPage = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize.value)));

watch([keyword, status], () => {
  page.value = 1;
});

watch(maxPage, (value) => {
  if (page.value > value) {
    page.value = value;
  }
});

function resetFilters() {
  keyword.value = '';
  status.value = 'all';
  page.value = 1;
}

const dialogVisible = ref(false);
const formRef = ref<FormInstance>();
const form = reactive({
  customer: '',
  amount: 199,
  status: 'pending' as OrderStatus,
  channel: '官网商城' as OrderChannel,
});

const rules: FormRules = {
  customer: [
    { required: true, message: '请输入客户名称', trigger: 'blur' },
    { min: 2, message: '客户名称至少 2 个字符', trigger: 'blur' },
  ],
  amount: [{ required: true, message: '请输入订单金额', trigger: 'change' }],
};

async function openCreate() {
  form.customer = '';
  form.amount = 199;
  form.status = 'pending';
  form.channel = '官网商城';
  dialogVisible.value = true;
  await nextTick();
  formRef.value?.clearValidate();
}

async function submitOrder() {
  if (!formRef.value) {
    return;
  }

  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    return;
  }

  const order = orders.create({
    customer: form.customer.trim(),
    amount: form.amount,
    status: form.status,
    channel: form.channel,
  });
  dialogVisible.value = false;
  page.value = 1;
  ElMessage.success(`订单 ${order.id} 已创建`);
}

function shipOrder(row: Order) {
  orders.updateStatus(row.id, 'shipped');
  ElMessage.success(`订单 ${row.id} 已发货`);
}

function completeOrder(row: Order) {
  orders.updateStatus(row.id, 'completed');
  ElMessage.success(`订单 ${row.id} 已完成`);
}

async function removeOrder(row: Order) {
  try {
    await ElMessageBox.confirm(`确定删除订单 ${row.id} 吗？删除后不可恢复。`, '删除订单', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消',
    });
  } catch {
    return;
  }

  orders.remove(row.id);
  ElMessage.success('订单已删除');
}

function statusMeta(value: OrderStatus) {
  return ORDER_STATUS_META[value];
}
</script>

<template>
  <div class="space-y-4">
    <div
      class="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 shadow-card lg:flex-row lg:items-center"
    >
      <el-input
        v-model="keyword"
        placeholder="搜索订单号或客户"
        clearable
        :prefix-icon="Search"
        class="lg:w-72"
      />
      <el-select v-model="status" placeholder="订单状态" class="lg:w-40">
        <el-option label="全部状态" value="all" />
        <el-option
          v-for="option in statusOptions"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        />
      </el-select>
      <el-button :icon="RefreshLeft" @click="resetFilters">重置</el-button>
      <div class="lg:ml-auto">
        <el-button type="primary" :icon="Plus" @click="openCreate">新增订单</el-button>
      </div>
    </div>

    <div class="rounded-xl border border-line bg-surface p-4 shadow-card">
      <div class="mb-3 flex flex-wrap items-center gap-2 text-sm text-faint">
        <span>共 {{ filtered.length }} 条订单</span>
        <span class="text-line">·</span>
        <span>其中待发货 {{ orders.pendingCount }} 条</span>
      </div>

      <el-table :data="paged" row-key="id" class="w-full">
        <el-table-column prop="id" label="订单号" min-width="170" />
        <el-table-column prop="customer" label="客户" min-width="110" />
        <el-table-column label="金额" width="120" align="right">
          <template #default="{ row }">
            <span class="tabular-nums">¥{{ row.amount.toLocaleString('zh-CN') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMeta(row.status).type" size="small" effect="light">
              {{ statusMeta(row.status).label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="channel" label="渠道" width="110" />
        <el-table-column prop="createdAt" label="创建时间" width="120" />
        <el-table-column label="操作" width="190" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'paid'"
              link
              type="primary"
              size="small"
              @click="shipOrder(row)"
            >
              发货
            </el-button>
            <el-button
              v-if="row.status === 'shipped'"
              link
              type="success"
              size="small"
              @click="completeOrder(row)"
            >
              完成
            </el-button>
            <el-button link type="danger" size="small" @click="removeOrder(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt-4 flex justify-end">
        <el-pagination
          v-model:current-page="page"
          layout="total, prev, pager, next"
          :total="filtered.length"
          :page-size="pageSize"
          background
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" title="新增订单" width="480px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="客户名称" prop="customer">
          <el-input v-model="form.customer" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="订单金额" prop="amount">
          <el-input-number v-model="form.amount" :min="1" :max="99999" :step="10" class="w-full" />
        </el-form-item>
        <el-form-item label="订单状态" prop="status">
          <el-select v-model="form.status" class="w-full">
            <el-option
              v-for="option in statusOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="来源渠道">
          <el-select v-model="form.channel" class="w-full">
            <el-option label="官网商城" value="官网商城" />
            <el-option label="小程序" value="小程序" />
            <el-option label="线下门店" value="线下门店" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitOrder">创建订单</el-button>
      </template>
    </el-dialog>
  </div>
</template>
