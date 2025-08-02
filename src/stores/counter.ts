import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

import type { Room } from '@/interfaces/interface'

// export const useCounterStore = defineStore('counter', () => {
//   const count = ref(0)
//   const doubleCount = computed(() => count.value * 2)
//   function increment() {
//     count.value++
//   }

//   return { count, doubleCount, increment }
// })

export const useRoomStore = defineStore('room', () => {
  const selectedRoom = ref<Room | null>(null)
  const roomId = ref<number | null>(null)

    function selectRoom(room: Room) {
    selectedRoom.value = room
    roomId.value = room.room_id
  }

  return {
    selectedRoom,
    roomId,
    selectRoom,
  }
})