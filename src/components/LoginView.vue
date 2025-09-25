<!-- src/components/LoginView.vue -->
<template>

  <div class="page-root">
    <Toast/>
    <div
        class="bg-layer"
        :style="{
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.55)), url('${bgUrl}')`
      }"
    ></div>

    <!-- 内容层 -->
    <div class="content">
      <section class="left-col">
        <div class="brand">
          <h5 class="subtitle">{{ t('login.subtitle') }}</h5>
          <h1 class="title">{{ t('login.title') }}</h1>
        </div>
        <!-- 语言切换 -->
        <div class="lang-switch flex gap-4 mb-3">
          <div class="flex items-center gap-2">
            <RadioButton v-model="currentLocale" inputId="lang-zh" name="lang" value="zh-CN"/>
            <label for="lang-zh">中文</label>
          </div>
          <div class="flex items-center gap-2">
            <RadioButton v-model="currentLocale" inputId="lang-en" name="lang" value="en-US"/>
            <label for="lang-en">English</label>
          </div>
        </div>

        <Card class="login-card">
          <template #content>
            <form class="flex flex-column gap-3" @submit.prevent="onSubmit">
              <div class="flex flex-column gap-2">
                <label for="username" class="font-medium">{{ $t('login.username') }}</label>
                <InputText
                    id="username"
                    v-model.trim="username"
                    type="text"
                    :placeholder="$t('login.usernamePlaceholder')"
                    autocomplete="username"
                />
              </div>

              <div class="flex flex-column gap-2">
                <label for="password" class="font-medium">{{ $t('login.password') }}</label>
                <Password
                    id="password"
                    v-model="password"
                    :feedback="false"
                    toggleMask
                    :inputProps="{ autocomplete: 'current-password', placeholder: $t('login.passwordPlaceholder') }"
                />
              </div>

              <Button
                  type="submit"
                  class="w-full"
                  :label="t('login.button')"
                  icon="pi pi-sign-in"
                  severity="info"
              />
            </form>
          </template>
        </Card>


      </section>

      <!-- 右下角版本号 -->
      <footer class="version">{{ t('common.version') }}: {{ version }}</footer>
    </div>
  </div>
</template>

<script setup>
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import {ref, watch} from 'vue';
import Toast from "primevue/toast";
import {useToast} from "primevue/usetoast";
import {useRouter} from "vue-router";
import {useI18n} from "vue-i18n";
import RadioButton from 'primevue/radiobutton';

const {t, locale} = useI18n();
const router = useRouter();
const username = ref('');
const password = ref('');
const version = 'V 1.1.0';
const bgUrl = new URL('../assets/bg.png', import.meta.url).href;
const toast = useToast();

const currentLocale = ref(localStorage.getItem('locale') || locale.value)
watch(currentLocale, (newVal) => {
  locale.value = newVal
  localStorage.setItem('locale', newVal)
})

function onSubmit() {
  if (!username.value || !password.value) {
    toast.add({
      severity: 'error',
      summary: t('error.title'),
      detail: t('error.empty'),
      life: 3000
    })
    return
  }
  localStorage.setItem('token', '1')
  localStorage.setItem('username', username.value)
  router.push('/home')
}

</script>

<style scoped>
/* 页面根：铺满窗口 */
.page-root {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: #fff;
}

/* 背景层：图片 + 暗色渐变罩 */
.bg-layer {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: saturate(1.1);
  z-index: 0;
}

/* 内容层：左右布局 */
.content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 4rem;
  min-height: 100vh;
  padding: 3rem 4rem;
}

/* 左侧区域 */
.left-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2rem;
}

.brand .subtitle {
  margin: 0 0 .5rem 0;
  font-weight: 500;
  opacity: .95;
}

.brand .title {
  margin: 0;
  font-size: clamp(24px, 4vw, 40px);
  line-height: 1.25;
  font-weight: 600;
  letter-spacing: .5px;
}

/* 登录卡片 */
.login-card {
  --bg: rgba(20, 30, 30, 0.55);
  background: var(--bg);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, .08);
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, .25);
  color: #e9f5ee;
  max-width: 420px;
}


.placeholder i {
  font-size: 1.1rem;
}


/* 右下角版本号 */
.version {
  position: absolute;
  right: 1.5rem;
  bottom: 1rem;
  font-size: .9rem;
  opacity: .9;
  text-shadow: 0 2px 6px rgba(0, 0, 0, .4);
}

/* 响应式：窄屏改为上下布局 */
@media (max-width: 960px) {
  .content {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem;
  }

  .right-col {
    display: none;
  }
}

:deep(.p-password-input) {
  width: 100%;
}

</style>
