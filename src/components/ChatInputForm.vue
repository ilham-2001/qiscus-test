<template>

  <div class="border border-gray-200 flex p-2 justify-between gap-2">
    <input class="min-w-[80%] p-2" type="text" v-model="message" @keyup.enter="sendMessage" placeholder="Type a message">
    <button class="min-w-[20%] border border-gray-200 rounded-xl" @click="sendMessage">Send</button>
  </div>

</template>

<script lang="ts">
  import { useMessageStore } from '@/stores/messageState';
import { useRoomStore } from '@/stores/roomState';
import { storeToRefs } from 'pinia';
import { defineComponent, ref } from 'vue';

  export default defineComponent({
    name: 'ChatInputForm',
    emits: ['send-message'],
    setup() {
      const message = ref('')
      
      const messageStore = useMessageStore()
      const roomStore = useRoomStore()
      const { roomId } = storeToRefs(roomStore)

      const sendMessage = () => {
        if (message.value.trim() === "") {
          return
        }

        messageStore.onSendMessage(message.value)

        const existInLocal = localStorage.getItem('chat-history') !== null
        messageStore.saveToLocal(existInLocal, roomId.value?? '')
        
        message.value = ''
      }

      return {
        sendMessage,
        message
      }
    }
  })

</script>