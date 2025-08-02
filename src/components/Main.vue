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

import { useRoomStore } from '@/stores/counter'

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
    const roomId = ref<number | null>(null)

    const onSelectedRoom = (room: Room) => {
      console.log(room.room_id, roomId.value);
      
      selectedRoom.value = room
      roomId.value = room.room_id
    }

    return {
      roomList,
      onSelectedRoom,
      selectedRoom,
    }
  },
})
</script>
