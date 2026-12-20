import { createContentLoader } from 'vitepress'
import { transformPages } from '../utils'

export default createContentLoader('notes/**/*.md', {
  includeSrc: true,
  transform(rawData) {
    return transformPages(rawData, 'notes')
  }
})
