import {createRouter, createWebHistory} from 'vue-router';
import LoginView from '../components/LoginView.vue';
import HomeView from "../components/HomeView.vue";
import ScoreView from "../views/ScoreView.vue";
import ReportView from '../views/ReportView.vue'
import RuleAcademicView from '../views/RuleAcademicView.vue';
import RuleTeachingView from '../views/RuleTeachingView.vue';
import RuleResearchView from '../views/RuleResearchView.vue';
import RankDeptView from '../views/RankDeptView.vue';
import RankTeamView from '../views/RankTeamView.vue';
import RankUserView from '../views/RankUserView.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', redirect: '/login'},
        {path: '/login', name: 'login', component: LoginView},
        {path: '/home', name: 'home', component: HomeView},
        { path: '/score', name: 'score', component: ScoreView },
        { path: '/report', component: ReportView },
        { path: '/rule-academic', component: RuleAcademicView },
        { path: '/rule-teaching', component: RuleTeachingView },
        { path: '/rule-research', component: RuleResearchView },
        { path: '/rank-dept', component: RankDeptView },
        { path: '/rank-team', component: RankTeamView },
        { path: '/rank-user', component: RankUserView }



    ]
})
router.beforeEach((to, _from, next) => {
    const authed = !!localStorage.getItem('token')
    if (to.path !== '/login' && !authed) return next('/login')
    next()
})

export default router
