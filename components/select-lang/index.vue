<!-- @format -->

<script setup lang="ts">
// const { locale, setLocale } = useI18nLocale()
// function handleClick({ key }: any) {
//   setLocale(key)
// }
</script>

<template>
  <el-dropdown :hide-on-click="false">
    <svgo-language class="!w-24px !h-24px " />
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item>CN 简体中文</el-dropdown-item>
        <el-dropdown-item>US English</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>
