<script lang="ts">
  import SvelteMarkdown from 'svelte-markdown'
  // noinspection TypeScriptCheckImport
  import type {PageData} from './$types'

  export let data: PageData
  $:source = data.markdown
</script>

<article class="prose pt-20 px-5">
  <SvelteMarkdown {source} />
</article>
