<script>
  import yaml from 'js-yaml'
  import _ from 'lodash'
  import activitiesYaml from '../../self-taught/activities.yaml?raw'
  import parseDate from '$lib/parseDate.ts'

  const activities = yaml.load(activitiesYaml)
  const activitiesArray = _.toPairs(activities)
  console.log(activitiesArray)
</script>

<div class="pt-20">
  {#each activitiesArray as [key, entry]}
    <div class="flex flex-col">
      <div class="px-8 items-center space-y-2 whitespace-normal">
        <div class="text-lg font-bold">{entry.title}</div>
        <div class="flex flex-col px-6 whitespace-normal">
          <div><span class="font-bold">Description:</span> {entry.desc}</div>
          <div><span class="font-bold">Started:</span> {parseDate(entry.started_at)}</div>
          <div><span class="font-bold">Finished:</span> {parseDate(entry.finished_at)}</div>
          <div><span class="font-bold">Links:</span> {entry.links}</div>
        </div>
        <div class="divider"></div>
      </div>
    </div>
  {/each}
</div>
