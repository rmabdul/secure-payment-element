export function isValidCardNumber(value: string) {
    return /^\d{16}$/.test(value.replace(/\s/g, ""));
  }
  
  export function isValidExpiry(value: string) {
    const match = value.match(/^(\d{2})\/(\d{2})$/);
    if (!match) return false;
  
    const month = Number(match[1]);
    return month >= 1 && month <= 12;
  }
  
  export function isValidCVC(value: string) {
    return /^\d{3,4}$/.test(value);
  }
  
  export function isValidPostal(value: string) {
    return value.length >= 5;
  }
  