<template>
  <div class="grid min-h-screen place-items-center bg-page px-4 text-center">
    <div>
      <p class="text-6xl font-bold text-brand">404</p>
      <h1 class="mt-4 text-xl font-semibold">页面不存在</h1>
      <p class="mt-2 text-sm text-faint">你访问的地址未在运营台中注册。</p>
      <el-button type="primary" class="mt-6" @click="$router.push('/overview')">
        返回经营概览
      </el-button>
    </div>
  </div>
</template>
