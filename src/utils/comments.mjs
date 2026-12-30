const key = 'comments.v1'
export function readComments(storage) {
  try {
    const items = JSON.parse(storage.getItem(key) || '[]')
    return Array.isArray(items) ? items.filter(item => item && typeof item.id === 'string' &&
      typeof item.name === 'string' && typeof item.comment === 'string' &&
      (!item.createdAt || Number.isFinite(Date.parse(item.createdAt)))) : []
  } catch { return [] }
}
export function saveComments(storage, items) {
  try { storage.setItem(key, JSON.stringify(items)); return true } catch { return false }
}
export function editComment(items, id, text) {
  const comment = text.trim()
  return comment ? items.map(item => item.id === id ? {...item, comment} : item) : items
}
