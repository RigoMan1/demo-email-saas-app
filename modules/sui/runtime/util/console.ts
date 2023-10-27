/* eslint-disable no-console */

// Utilities
import { warn } from 'vue'

export function consoleWarn(message: string): void {
  warn(`Sui: ${message}`)
}

export function consoleError(message: string): void {
  warn(`Sui error: ${message}`)
}