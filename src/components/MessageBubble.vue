<template>

  <div :class="['w-max border p-3 border-gray-300 rounded-t-lg rounded-br-lg max-w-[400px]', from === 'sender'? 'self-end': '']">
    {{ message }}
  </div>

</template>

<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
    name: 'MessageBubble',
    props: {
      from: {
        type: String
      },
      message: {
        type: String
      }
    }
  })

</script>