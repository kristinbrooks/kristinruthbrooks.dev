export default async (slug: string) => {
  const markdownPromisesByPath = import.meta.glob('$lib/../../notes/**/*.md', {as: 'raw'})
  const markdownBySlug = {}
  for (const markdownFilePath in markdownPromisesByPath) {
    await markdownPromisesByPath[markdownFilePath]().then((markdown) => {
      const slugPath = markdownFilePath.slice(7)
      markdownBySlug[slugPath] = markdown
    })
  }
  console.log(slug)
  return {
    markdown: markdownBySlug[slug],
  }
}
