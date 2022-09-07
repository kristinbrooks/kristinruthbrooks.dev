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
    <div>Title: {entry.title}</div>
    <div>Description: {entry.desc}</div>
    <div>Started: {entry.started_at}</div>
    <div>Finished: {entry.finished_at}</div>
    <div>Tags: {entry.tags}</div>
    <div>Links: {entry.links}</div>
  {/each}
</main>
