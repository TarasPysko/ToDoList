export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '')
}

function basePhone(phone: string): string {
  return normalizePhone(phone.split(/\s*x\s*/i)[0])
}

export function phonesMatch(inputPhone: string, userPhone: string): boolean {
  return basePhone(inputPhone) === basePhone(userPhone)
}
