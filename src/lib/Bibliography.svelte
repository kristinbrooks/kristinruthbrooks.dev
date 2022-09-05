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
    <div>{key}</div>
    <div>{entry.title}</div>
  {/each}
</main>
