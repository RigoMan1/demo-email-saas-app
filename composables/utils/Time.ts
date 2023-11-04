import { computed } from 'vue'
import type { Ref } from 'vue'

interface TimeNum {
  seconds: Ref<number>
  minutes: Ref<number>
  hours: Ref<number>
  days: Ref<number>
}

export default class Time {

  static getTimeFromSeconds(secs: Ref<number>): TimeNum {
    const totalSeconds = computed(() => Math.ceil(secs.value))
    const days = computed(() => Math.floor(totalSeconds.value / (60 * 60 * 24)))
    const hours = computed(() =>
      Math.floor((totalSeconds.value % (60 * 60 * 24)) / (60 * 60))
    )
    const minutes = computed(() =>
      Math.floor((totalSeconds.value % (60 * 60)) / 60)
    )
    const seconds = computed(() => Math.floor(totalSeconds.value % 60))

    return {
      seconds,
      minutes,
      hours,
      days,
    }
  }

  static getSecondsFromExpiry(expiry: number, shouldRound?: boolean): number {
    const now = new Date().getTime()
    const milliSecondsDistance = expiry - now
    if (milliSecondsDistance > 0) {
      const val = milliSecondsDistance / 1000
      return shouldRound ? Math.round(val) : val
    }
    return 0
  }
}