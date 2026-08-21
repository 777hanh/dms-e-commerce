

export function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0
  }).format(price);
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: 'numeric', 
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric'
  }).format(date);
}

export function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function formatCurrency(value) {
  if (!value) return ''
  const numberStr = value.toString().replace(/\D/g, '')
  if (!numberStr) return ''
  return parseInt(numberStr, 10).toLocaleString('en-US') 
}


export function parsePrice(value) {
  if (typeof value === 'number') {
    return value
  }
  if (!value) {
    return 0
  }

  const cleanedValue = value
    .toString()
    .replace(/\s/g, '')   // Loại bỏ khoảng trắng
    .replace(/[^0-9.]/g, '')  // Giữ lại số và dấu chấm (chỉ giữ lại dấu chấm đầu tiên)
  
  return parseFloat(cleanedValue) || 0
}