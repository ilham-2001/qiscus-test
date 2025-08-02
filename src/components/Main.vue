<template>
  <!-- <h1>{{ msg }}</h1> -->
  <div class="flex gap-4 max-h-[100vh] overflow-hidden">
    <RoomList :roomList="roomList" @selected-room="onSelectedRoom"></RoomList>
    <ChatView v-if="selectedRoom" :room="selectedRoom"></ChatView>
    <div v-else class="flex items-center justify-center w-full">Start to Chat Now</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import type { Room } from '@/interfaces/interface'

import RoomList from '@/components/RoomList.vue'
import ChatView from '@/components/ChatView.vue'

import users from '@/data/list_rooms.json'

export default defineComponent({
  name: 'MainComponent',
  components: {
    RoomList,
    ChatView,
  },
  props: {
    msg: {
      type: String,
    },
  },
  setup() {
    const roomList = users.data.customer_rooms
    const selectedRoom = ref<Room | null>(null)

    const onSelectedRoom = (room: Room) => {
      selectedRoom.value = room
    }

    return {
      roomList,
      onSelectedRoom,
      selectedRoom,
    }
  },
})
</script>
