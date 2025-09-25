<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter, useRoute } from 'vue-router';
import Breadcrumb from 'primevue/breadcrumb';
import { reportConfig} from "../config/reportConfig.js";

const props = defineProps({
  module: { type: String, required: true },
  level2: { type: String, default: null },
  level3: { type: String, default: null },
  showHome: { type: Boolean, default: true },
  homeTo: { type: [String, Object], default: '/' }
})

const { t } = useI18n();
const router = useRouter();
const route = useRoute();

const home = computed(() =>
    props.showHome ? { icon: 'pi pi-home', to: props.homeTo } : null
)

const segments = computed(() => {
  const arr = []

  if (props.module === 'report') {
    // 一级
    arr.push({
      label: t(reportConfig.meta.titleKey),
      to: { name: 'report' }
    })

    // 二级（competition/paper/grant）
    if (props.level2 && reportConfig[props.level2]) {
      arr.push({
        label: t(reportConfig[props.level2].labelKey),
        to: { name: 'report', query: { type: props.level2 } }
      })
    }

    // 三级
    if (props.level2 && props.level3) {
      const l3 = reportConfig[props.level2].level3Options.find(i => i.value === props.level3)
      if (l3) {
        arr.push({
          label: t(l3.labelKey),
          to: { name: 'report', query: { type: props.level2, sub: props.level3 } }
        })
      }
    }
  }

  return arr
})

function onItemClick(e) {
  if (e?.item?.to) router.push(e.item.to)
}
</script>

<template>
  <Breadcrumb
      :home="home || undefined"
      :model="segments"
      @item-click="onItemClick"
  />
</template>
