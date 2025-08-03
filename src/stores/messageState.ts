import { ref, toRaw } from 'vue'
import { defineStore } from 'pinia'

import _ from 'lodash'

import type { Message } from '@/interfaces/interface'
import randomResponse from '@/data/random_response.json'

export const useMessageStore = defineStore('message', () => {
  const messageSent = ref<Message[]>([])

  const response = randomResponse.data

  const onSendMessage = (msg: string) => {
    const serverRes = _.sample(response)
    messageSent.value = [...messageSent.value, { sender: msg, receiver: serverRes!.message }]
  }

  const loadFromLocal = (roomid: string) => {
    const localData = JSON.parse(localStorage.getItem('chat-history')!)

    if (localData !== null) {
      for (const record of localData) {
        if (record.roomid === roomid ) {          
          messageSent.value = record.history
        }
      }
    }

  }

  const saveToLocal = (existInLocal: boolean, roomid: string) => {
    if (messageSent.value.length !== 0) {
      if (!existInLocal) {
        localStorage.setItem(
          'chat-history',
          JSON.stringify([{ roomid, history: toRaw(messageSent.value) }]),
        )
      } else {
        const previousHistory = JSON.parse(localStorage.getItem('chat-history')!)
        let historyCreated = false
        let recordIndex

        for (const [index, record] of previousHistory.entries()) {                    
          if (record.roomid === roomid) {
            historyCreated = true
            recordIndex = index            
          }
        }

        if (historyCreated) {
          previousHistory[recordIndex].history = [
            ...previousHistory[recordIndex].history,
            ...toRaw(messageSent.value),
          ]
          localStorage.setItem('chat-history', JSON.stringify(previousHistory))
        } else {
          localStorage.setItem(
            'chat-history',
            JSON.stringify([...previousHistory, { roomid, history: toRaw(messageSent.value) }]),
          )
        }
      }
    }
  }

  const emptyCurrentHistoryMessage = () => {
    messageSent.value = []
  }


  return {
    saveToLocal,
    loadFromLocal,
    emptyCurrentHistoryMessage,
    messageSent,
    onSendMessage,
  }
})
