<script>
  import activitiesYaml from '../../self-taught/activities.yaml?raw'
  import yaml from 'js-yaml'
  import _ from 'lodash'

  const activities = yaml.load(activitiesYaml)
  const activitiesArray = _.toPairs(activities)
  console.log(activitiesArray)
</script>

<main>
  {#each activitiesArray as [key, entry]}
    <div>{key}</div>
    <div>{entry.title}</div>
  {/each}
</main>
