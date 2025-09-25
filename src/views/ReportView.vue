<script setup>
import { ref, computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import Splitter from 'primevue/splitter';
import SplitterPanel from 'primevue/splitterpanel';
import Listbox from 'primevue/listbox';
import InputText from 'primevue/inputtext';
import Dropdown from 'primevue/dropdown';
import Button from 'primevue/button';
import Breadcrumb from 'primevue/breadcrumb';
import { reportConfig} from "../config/reportConfig.js";
import { useRouter } from 'vue-router';

const { t } = useI18n();
const router = useRouter();

const categoryKeys = Object.keys(reportConfig).filter(
    k => reportConfig[k] && 'labelKey' in reportConfig[k]
)

/* 二级当前值  */
const level2 = ref(categoryKeys[0] ?? null)
const level2OptionsI18n = computed(() =>
    categoryKeys.map(key => ({
      value: key,
      label: t(reportConfig[key].labelKey)
    }))
)
const home = computed(() => ({
  icon: 'pi pi-home',
  to: { name: 'home' },
  command: () => {
    // 兜底跳转
    router.push({ name: 'home' }).catch(() => {})
  }
}))

/* 当前二级配置 */
const currentCat = computed(() => (level2.value ? reportConfig[level2.value] : null))

/* 三级当前值 */
const level3 = ref(null)
const level3OptionsI18n = computed(() =>
    (currentCat.value?.level3Options ?? []).map(o => ({
      value: o.value,
      label: t(o.labelKey)
    }))
)

/* 切换二级时，自动选中三级第一个 */
watch(level2, () => {
  level3.value = level3OptionsI18n.value[0]?.value ?? null
}, { immediate: true })

/** 表单字段 */
const fieldsI18n = computed(() => {
  if (!level3.value || !currentCat.value) return []
  const raw = currentCat.value.form?.[level3.value] ?? []
  return raw.map(f => ({
    ...f,
    label: t(f.labelKey),
    options: f.options
        ? f.options.map(opt => ({ value: opt.value, label: t(opt.labelKey) }))
        : undefined
  }))
})
const breadcrumbItems = computed(() => {
  const items = [
    { label: t(reportConfig.meta.titleKey), to: { name: 'report' } } // 申报成果
  ]
  if (level2.value && reportConfig[level2.value]) {
    items.push({
      label: t(reportConfig[level2.value].labelKey),
      to: { name: 'report', query: { type: level2.value } }
    })
  }
  if (level2.value && level3.value) {
    const l3 = (reportConfig[level2.value].level3Options || []).find(i => i.value === level3.value)
    if (l3) {
      items.push({
        label: t(l3.labelKey),
        to: { name: 'report', query: { type: level2.value, sub: level3.value } }
      })
    }
  }
  return items
})

function submit() {
  const payload = {
    category: level2.value,
    level: level3.value

  }
  console.log('提交内容:', payload)
}
</script>

<template>
  <Breadcrumb :home="home" :model="breadcrumbItems" />
  <!-- 整体左右分栏 -->
  <Splitter style="height: calc(100vh - 20px)">
    <!-- 左侧导航 -->
    <SplitterPanel :size="20" :minSize="16" class="nav-col">
      <Splitter layout="vertical">
        <!-- 一级标题 -->
        <SplitterPanel :size="12" class="glass center">
          <div class="l1-title">{{ t(reportConfig.meta.titleKey) }}</div>
        </SplitterPanel>

        <!-- 二级：类别 -->
        <SplitterPanel :size="30" class="glass">
          <div class="panel-title">{{ t('report.chooseCategory') }}</div>
          <Listbox
              v-model="level2"
              :options="level2OptionsI18n"
              optionLabel="label"
              optionValue="value"
              class="lb"
          />
        </SplitterPanel>

        <!-- 三级：级别/分组 -->
        <SplitterPanel :size="58" class="glass">
          <div class="panel-title">{{ t('report.chooseLevel') }}</div>
          <Listbox
              v-model="level3"
              :options="level3OptionsI18n"
              optionLabel="label"
              optionValue="value"
              class="lb"
          />
        </SplitterPanel>
      </Splitter>
    </SplitterPanel>

    <!-- 右侧：面包屑 + 表单 -->
    <SplitterPanel :size="80" class="main-panel">

      <!-- 表单区域（横向排列，自动换行） -->
      <div v-if="fieldsI18n.length" class="form-row">
        <div v-for="f in fieldsI18n" :key="f.label" class="field">
          <label>{{ f.label }}：</label>
          <InputText v-if="f.type==='input'" />
          <Dropdown
              v-else-if="f.type==='select'"
              :options="f.options"
              optionLabel="label"
              optionValue="value"
          />
        </div>

        <div class="field">
          <Button :label="t('report.submit')" @click="submit" />
        </div>
      </div>

      <div v-else class="empty-tip">{{ t('report.placeholders.selectPrompt') }}</div>
    </SplitterPanel>
  </Splitter>
</template>

<style scoped>
/* 左右区域内边距 */
.nav-col { padding: 8px; }
.main-panel { padding: 12px; }

/* 毛玻璃卡片 */
.glass {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: 12px;
  color: #fff;
  padding: 10px;
}

/* 标题与小标题 */
.center { display: grid; place-items: center; }
.l1-title { font-size: 18px; font-weight: 700; letter-spacing: .5px; }
.panel-title { font-size: 13px; opacity: .85; margin-bottom: 6px; }

/* Listbox 宽度 */
.lb { width: 100%; }


.form-row {
  display: flex;
  align-items: center;
  gap: 12px; /* 控件之间的间距 */
  flex-wrap: wrap; /* 超出时自动换行 */
}

.field {
  display: flex;
  align-items: center;
  gap: 6px;
}

.empty-tip { opacity: .85; }
</style>
