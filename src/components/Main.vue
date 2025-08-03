<template>
  <div class="flex gap-4 max-h-[100vh] overflow-hidden">
    <RoomList :roomList="roomList"></RoomList>
    <router-view />
  </div>
</template>

<script lang="ts">
import { defineComponent, watch } from 'vue'
import type { Room } from '@/interfaces/interface'

import RoomList from '@/components/RoomList.vue'

import { storeToRefs } from 'pinia'
import { useRoomStore } from '@/stores/roomState'

import users from '@/data/list_rooms.json'
import { useRoute } from 'vue-router'

export default defineComponent({
  name: 'MainComponent',
  components: {
    RoomList,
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
    const router = useRoute()

    watch(
      () => router.params.roomId,
      (newId) => {
        if (newId) {
          const room = roomList.find((r) => r.room_id === newId)
          if (room) {
            roomStore.selectRoom(room)
          }
        }
      },
      { immediate: true }
    )

    return {
      roomList,
      selectedRoom: selectedRoom
    }
  },
})
</script>
