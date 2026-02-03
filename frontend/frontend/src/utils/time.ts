// 格式化时间
export function formatTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diff = now.getTime() - date.getTime()

  const minute = 60 * 1000
  const hour = 60 * minute
  const day = 24 * hour

  // 小于1分钟
  if (diff < minute) {
    return '刚刚'
  }
  // 小于1小时
  if (diff < hour) {
    const minutes = Math.floor(diff / minute)
    return `${minutes}分钟前`
  }
  // 小于1天
  if (diff < day) {
    const hours = Math.floor(diff / hour)
    return `${hours}小时前`
  }
  // 大于1天，显示具体日期
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const dayOfMonth = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${month}月${dayOfMonth}日 ${hours}:${minutes}`
}
