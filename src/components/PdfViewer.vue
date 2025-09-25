<script setup>
import {ref} from "vue";

const props = defineProps(["pdfurl"]);

// const pdfurl = ref("https://www.pdf995.com/samples/pdf.pdf#view=FitH&page=3 ");
// function changeurl(){
//   pdfurl.value="https://sample-files.com/downloads/documents/pdf/basic-text.pdf#view=FitH";
// }


</script>

<template>
  <button @click="changeurl">预览</button>
  <hr>
  <iframe :src="pdfurl" style="height: 500px;width:100%"></iframe>

</template>

<style scoped>

</style>