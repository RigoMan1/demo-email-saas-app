export default class Validate {
  static expiryTimestamp(expiryTimestamp: number): boolean {
    const isValid = new Date(expiryTimestamp).getTime() > 0
    return isValid
  }
}