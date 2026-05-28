export const getVideoUrl = (path: string | null): string => {
  if (!path) return ''

  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('file://')) {
    return path
  }

  return 'file://' + path
}
