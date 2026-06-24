<!-- @format -->

<script setup lang="ts">
import { ConstKeys } from "~/enums/const-enums"

useHead({
  title: "EJET Spark Online Product Selection Library",
  meta: [
    {
      name: "description",
      content:
        "EJET Selection is a wholesale marketplace connecting global retailers with top-quality Chinese wholesale suppliers. Shop wholesale from selected brands offering unique home decor products.",
    },
    {
      property: "og:title",
      content:
        "EJET Selection | Top Wholesale Marketplace Connecting You to Quality",
    },
    {
      property: "og:description",
      content:
        "EJET Selection is a wholesale marketplace connecting global retailers with top-quality Chinese wholesale suppliers. Shop wholesale from selected brands offering unique home decor products.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "twitter:title",
      content:
        "EJET Selection | Top Wholesale Marketplace Connecting You to Quality",
    },
    {
      property: "twitter:description",
      content:
        "EJET Selection is a wholesale marketplace connecting global retailers with top-quality Chinese wholesale suppliers. Shop wholesale from selected brands offering unique home decor products.",
    },
    {
      property: "twitter:card",
      content: "summary_large_image",
    },
  ],
  link: [
    {
      rel: "canonical",
      href: `${ConstKeys.DOMAINPRO}/`,
    },
  ],
})
</script>

<template>
  <div>
    <business-home-banner />
    <div class="w-1400px mx-auto">
      新版本，敬请期待
      <business-home-welfare />
      <business-home-products />
      <business-home-week />
    </div>
    <business-home-section01 />
    <AppFooter />
  </div>
</template>

<style lang="less" scoped></style>
