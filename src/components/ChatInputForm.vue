<template>

  <div class="flex p-2 justify-between gap-2">
    <input class="min-w-[80%] p-2" type="text">
    <button class="min-w-[20%] border border-gray-200 rounded-xl">Send</button>
  </div>

</template>

<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
    name: 'ChatInputForm'
  })

</script>