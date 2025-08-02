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
          <MessageBubble
            from="sender"
            :message="msg.sender"
          />
          <MessageBubble
            v-if="msg.receiver"
            from="receiver"
            :message="msg.receiver"
          />
        </div>
      </div>
      <!-- End for chat view bubble -->
      <ChatInputForm @send-message="onSendMessage"></ChatInputForm>
    </main>
  </template>

  <script lang="ts">
  import { defineComponent, toRefs, watch, ref } from 'vue'
  import type { PropType } from 'vue'

  import _ from 'lodash'

  import type { Room, Message } from '@/interfaces/interface'

  import  ChatInputForm  from '@/components/ChatInputForm.vue'
  import MessageBubble from '@/components/MessageBubble.vue'

  import randomResponse from '@/data/random_response.json'

  export default defineComponent({
    name: 'ChatView',
    props: {
      room: {
        type: Object as PropType<Room>,
      },
    },
    components: {
      ChatInputForm,
      MessageBubble
    },
    setup(props) {
      const { room: roomRef } = toRefs(props)
      const messageSent = ref<Message[]>([])

      const response = randomResponse.data

      const onSendMessage = (msg: string) => {
          const serverRes = _.sample(response)
          console.log({ sender: msg, receiver: serverRes!.message});
          
          messageSent.value = [...messageSent.value, { sender: msg, receiver: serverRes!.message}]
           
      }

      watch(roomRef, (newVal) => {
        console.log(newVal)
      })

      return {
        roomRef,
        messageSent,
        onSendMessage
      }
    },
  })
  </script>
