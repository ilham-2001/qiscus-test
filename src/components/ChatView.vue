<template>
  <main class="flex flex-col border border-gray-300 w-full">
    <header class="p-4 bg-green-600 text-white">
      <div class="flex gap-2 items-center">
        <img class="h-10" :src="currentRoom?.user_avatar_url ?? ''" alt="avatar profile" />
        <p>{{ currentRoom?.name }}</p>
      </div>
    </header>
    <!-- This for chat view bubble -->
    <div class="flex flex-1 flex-col p-2 gap-2 overflow-auto scrollbar-hide">
      <div class="flex flex-col gap-1" v-for="(msg, index) in messageSent" :key="index">
        <MessageBubble from="sender" :message="msg.sender" :room="currentRoom" />
        <MessageBubble v-if="msg.receiver" from="receiver" :message="msg.receiver" :room="currentRoom" />
      </div>
    </div>
    <!-- End for chat view bubble -->
    <ChatInputForm></ChatInputForm>
  </main>
</template>

<script lang="ts">
import { computed, defineComponent, watch } from 'vue'
import type { PropType } from 'vue'

import type { Room } from '@/interfaces/interface'

import ChatInputForm from '@/components/ChatInputForm.vue'
import MessageBubble from '@/components/MessageBubble.vue'
import { useMessageStore } from '@/stores/messageState'
import { useRoomStore } from '@/stores/roomState'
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
    
    const roomStore = useRoomStore()
    const { selectedRoom } = storeToRefs(roomStore)


    const currentRoom = computed(() => props.room || selectedRoom.value)

    watch(
      () => props.roomId,
      (newRoomId) =>  {
        if (newRoomId) {
          messageStore.loadFromLocal(newRoomId)
        }
      },
      { immediate: true },
    )

    return {
      messageSent,
      currentRoom
    }
  },
})
</script>
