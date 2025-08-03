<template>
  <!-- <h1>{{ msg }}</h1> -->
  <div class="flex gap-4 max-h-[100vh] overflow-hidden">
    <RoomList :roomList="roomList"></RoomList>
    <ChatView v-if="selectedRoom" :room="selectedRoom"></ChatView>
    <div v-else class="flex items-center justify-center w-full">Start to Chat Now</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { Room } from '@/interfaces/interface'

import RoomList from '@/components/RoomList.vue'
import ChatView from '@/components/ChatView.vue'

import { storeToRefs } from 'pinia'
import { useRoomStore } from '@/stores/roomState'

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
    }
  },
  setup() {
    const roomList = users.data.customer_rooms as Room[]

    const roomStore = useRoomStore()
    const { selectedRoom } = storeToRefs(roomStore)

    const onSelectedRoom = (room: Room) => {
      // when switch to other room save the chat history to local storage to persist it

      roomStore.selectRoom(room)
    }

    return {
      roomList,
      onSelectedRoom,
      selectedRoom: selectedRoom
    }
  },
})
</script>
