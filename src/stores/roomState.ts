import { ref } from 'vue'
import { defineStore } from 'pinia'

import type { Room } from '@/interfaces/interface'

export const useRoomStore = defineStore('room', () => {
  const selectedRoom = ref<Room | null>(null)
  const roomId = ref<number | null>(null)
  const moveToOtherRoom = ref<boolean>(false)

  const selectRoom = (room: Room) => {
    moveToOtherRoom.value = room.room_id !== roomId.value && selectedRoom.value !== null? true: false
    console.log(moveToOtherRoom.value);

    selectedRoom.value = room
    roomId.value = room.room_id
  }

  return {
    selectedRoom,
    roomId,
    selectRoom,
  }
})