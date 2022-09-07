<script>
  import bibliographyYaml from '../../self-taught/bibliography.yaml?raw'
  import yaml from 'js-yaml'
  import _ from 'lodash'

  const bibliography = yaml.load(bibliographyYaml)
  const bibliographyArray = _.toPairs(bibliography)
  console.log(bibliographyArray)
</script>

<main>
  {#each bibliographyArray as [key, entry]}
    <div>Title: {entry.title}</div>
    <div>Author/Speaker: {entry.author_speaker}</div>
    <div>Media Type: {entry.media_type}</div>
    <div>URL: {entry.url}</div>
    <div>Date: {entry.date}</div>
    <div>Amount: {entry.amount}</div>
    <div>Notes: {entry.notes}</div>
  {/each}
</main>
