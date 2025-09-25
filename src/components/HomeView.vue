<script setup lang="ts">
import {useI18n} from 'vue-i18n';
import {ref} from 'vue';
import { useRouter } from 'vue-router';

const {t} = useI18n();
const router = useRouter();
const username = ref(localStorage.getItem('username') || '');

function go(path: string) {
  router.push('/' + path)
}
</script>

<template>
  <section>
    <h1 class="system-title">{{ t('home.systemTitle') }}</h1>
    <div class="grid">
      <div class="card A">
        <div class="user-info">
          <div class="value">{{ username }}</div>
        </div>
      </div>
      <div class="card B" @click="go('report')">{{ t('home.report') }}</div>
      <div class="card C">0 / 0</div>
      <div class="card D" @click="go('score')">{{ t('home.myScore') }}</div>
      <div class="card E" @click="go('rule-academic')">{{ t('home.academicRule') }}</div>
      <div class="card F" @click="go('rule-teaching')">{{ t('home.teachingRule') }}</div>
      <div class="card G" @click="go('rule-research')">{{ t('home.researchRule') }}</div>
      <div class="card H" @click="go('rank-dept')">{{ t('home.rankDept') }}</div>
      <div class="card I" @click="go('rank-team')">{{ t('home.rankTeam') }}</div>
      <div class="card J" @click="go('rank-user')">{{ t('home.rankUser') }}</div>
    </div>
  </section>
</template>

<style scoped>
section {
  display: flex;
  align-items: center;
  height: 100vh;
  justify-content: center;
  background: url("../assets/bg.png");
}

.grid {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(3, 100px);
  grid-gap: 5px;
  padding: 100px;

  background-size: cover;
  background-repeat: no-repeat;

  grid-template-areas:
      "A B D E H"
      "A B D F I"
      "A C D G J";
}

.card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 1.2em;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 不同卡片可以加一点渐变色调 */
.A { grid-area: A; background: linear-gradient(135deg, rgba(64,160,255,0.2), rgba(64,160,255,0.05)); }
.B { grid-area: B; background: linear-gradient(135deg, rgba(0,255,180,0.2), rgba(0,255,180,0.05)); }
.C { grid-area: C; background: linear-gradient(135deg, rgba(0,200,255,0.15), rgba(0,200,255,0.05)); }
.D { grid-area: D; background: linear-gradient(135deg, rgba(0,255,100,0.2), rgba(0,255,100,0.05)); }
.E { grid-area: E; background: linear-gradient(135deg, rgba(25,118,210,0.25), rgba(25,118,210,0.05)); }
.F { grid-area: F; background: linear-gradient(135deg, rgba(25,118,210,0.2), rgba(25,118,210,0.05)); }
.G { grid-area: G; background: linear-gradient(135deg, rgba(0,200,255,0.2), rgba(0,200,255,0.05)); }
.H { grid-area: H; background: linear-gradient(135deg, rgba(255,215,0,0.25), rgba(255,215,0,0.05)); color:#fff; }
.I { grid-area: I; background: linear-gradient(135deg, rgba(255,165,0,0.25), rgba(255,165,0,0.05)); color:#fff; }
.J { grid-area: J; background: linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,215,0,0.05)); color:#fff; }


.system-title {
  position: absolute;
  top: 20px;
  left: 30px;
  font-size: 22px;
  font-weight: 700;
  color: white;
  text-shadow: 0 2px 4px rgba(0,0,0,0.4);
}
</style>
