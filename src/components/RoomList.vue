<template>
  <aside class="flex flex-col gap-2 p-2 cursor-pointer max-h[100vh] overflow-y-scroll">
    <div
      v-for="room in roomList"
      :key="room.room_id"
      @click="onClickRoom(room)"
      class="flex gap-2 items-center p-2 rounded-lg border border-black"
    >
      <img class="h-[24px]" :src="room.user_avatar_url" alt="Profile avatar" />
      <div class="flex flex-col">
        <p class="font-medium">{{ room.name }}</p>
        <p v-if="!room.last_comment_text.includes('file')" class="text-sm">
          {{ room.last_comment_text }}
        </p>
        <p v-else class="text-sm">File is sent</p>
      </div>
    </div>
  </aside>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { Room } from '@/interfaces/interface'

export default defineComponent({
  name: 'RoomList',
  emits: ['selected-room'],
  props: {
    roomList: {
      type: Object as PropType<Room[]>,
    },
  },
  setup(_, { emit }) {
    const onClickRoom = (room: Room) => {
      emit('selected-room', room)
    }

    return {
      onClickRoom,
    }
  },
})
</script>
