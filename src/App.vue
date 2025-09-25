<script setup>
import {ref} from "vue";


const inputurl = ref("");

</script>

<template>
  <RouterView></RouterView>

<!--  <input type="text" name="pdf" id="pdf" v-model="inputurl"><button>切换</button>-->
<!--  <hr>-->
<!--  <pdf-viewer :pdfurl="inputurl" style="width: 500px;height: 500px"></pdf-viewer>-->
</template>

<style scoped>

</style>
