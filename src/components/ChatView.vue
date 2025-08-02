  <template>
    <main class="flex flex-col border border-gray-300 w-full h-full">
      <header class="p-4 bg-green-600 text-white">
        <div class="flex gap-2 items-center">
          <img class="h-10" :src="room?.user_avatar_url ?? ''" alt="avatar profile" />
          <p>{{ room?.name }}</p>
        </div>
      </header>
      <!-- This for chat view bubble -->
      <div class="h-full">
        <p>This is a buble chat</p>
      </div>
      <!-- End for chat view bubble -->
      <ChatInputForm></ChatInputForm>
    </main>
  </template>

  <script lang="ts">
  import { defineComponent, toRefs, watch } from 'vue'
  import type { PropType } from 'vue'
  import type { Room } from '@/interfaces/interface'
  import  ChatInputForm  from '@/components/ChatInputForm.vue'

  export default defineComponent({
    name: 'ChatView',
    props: {
      room: {
        type: Object as PropType<Room>,
      },
    },
    components: {
      ChatInputForm
    },
    setup(props) {
      const { room: roomRef } = toRefs(props)

      watch(roomRef, (newVal) => {
        console.log(newVal)
      })

      return {
        roomRef,
      }
    },
  })
  </script>
