<template>
  <main class="flex flex-col border border-gray-300 w-full">
    <header class="p-4 bg-green-600 text-white">
      <div class="flex gap-2 items-center">
        <img class="h-10" :src="room?.user_avatar_url ?? ''" alt="avatar profile" />
        <p>{{ room?.name }}</p>
      </div>
    </header>
    <!-- This for chat view bubble -->
    <div class="flex flex-1 flex-col p-2 gap-2 overflow-auto scrollbar-hide">
      <div class="flex flex-col gap-1" v-for="(msg, index) in messageSent" :key="index">
        <MessageBubble from="sender" :message="msg.sender" :room="room" />
        <MessageBubble v-if="msg.receiver" from="receiver" :message="msg.receiver" :room="room" />
      </div>
    </div>
    <!-- End for chat view bubble -->
    <ChatInputForm></ChatInputForm>
  </main>
</template>

<script lang="ts">
import { defineComponent, watch } from 'vue'
import type { PropType } from 'vue'

import type { Room } from '@/interfaces/interface'

import ChatInputForm from '@/components/ChatInputForm.vue'
import MessageBubble from '@/components/MessageBubble.vue'
import { useMessageStore } from '@/stores/messageState'
import { storeToRefs } from 'pinia'

export default defineComponent({
  name: 'ChatView',
  props: {
    room: {
      type: Object as PropType<Room>,
    },
    roomId: {
    type: String,
    required: true,
  },
  },
  components: {
    ChatInputForm,
    MessageBubble,
  },
  setup(props) {
    const messageStore = useMessageStore()
    const { messageSent } = storeToRefs(messageStore)

    watch(
      () => props.room?.room_id,
      (newRoomId) =>  {
        if (newRoomId) {
          messageStore.loadFromLocal(newRoomId)
        }
      },
      { immediate: true },
    )

    return {
      messageSent,
    }
  },
})
</script>
