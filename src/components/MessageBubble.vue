<template>
  <div :class="['flex gap-2', from === 'sender'? 'self-end rounded-bl-lg': 'rounded-br-lg']">
    <!-- <div :class="['rounded-full h-4 w-4 border border-black self-end', from === 'sender'? 'hidden': '']"></div> -->
     <img :class="['rounded-full p-1 h-7 w-7 border border-green-600 self-end', from === 'sender'? 'hidden': '']" :src="room?.user_avatar_url" alt="avatar image">
    <div class="w-max border p-3 border-gray-300 rounded-t-lg max-w-[400px]">
      <p :class="['text-[14px] text-green-600', from === 'sender'? 'hidden': '']">{{ room?.name }}</p>
      <p class="text-xs">{{ message }}</p>
    </div>
  </div>

</template>

<script lang="ts">
  import { defineComponent, type PropType } from 'vue';
  import type { Room } from '@/interfaces/interface';

  export default defineComponent({
    name: 'MessageBubble',
    props: {
      from: {
        type: String
      },
      message: {
        type: String
      },
      room: {
        type: Object as PropType<Room>
      }
    }
  })

</script>