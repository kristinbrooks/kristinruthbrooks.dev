<script>
  import yaml from 'js-yaml'
  import _ from 'lodash'
  import activitiesYaml from '../../self-taught/activities.yaml?raw'
  import parseDate from '$lib/helperFunctions/parseDate.ts'

  const activities = yaml.load(activitiesYaml)
  const activitiesArray = _.toPairs(activities)
  // console.log(activitiesArray)
  // activitiesArray.forEach(element => {
    // console.log(element.links)
  // })
</script>

{#each activitiesArray as [key, entry]}
  <div class="flex flex-col max-w-screen-laptop pt-4">
    <div class="px-8 items-center space-y-2 whitespace-normal">
      <div class="text-lg font-bold">{entry.title}</div>
      <div class="flex flex-col px-6 whitespace-normal">
        <div><span class="font-bold">Description:</span> {entry.desc}</div>
        <div><span class="font-bold">Started:</span> {parseDate(entry.started_at)}</div>
        <div><span class="font-bold">Finished:</span> {parseDate(entry.finished_at)}</div>
        <div><span class="font-bold">Links:</span>
          <div class="px-10">
            {#each entry.links as {desc, url}}
              <div>desc: {desc}</div>
              <div>url: {url}</div>
            {/each}
          </div>
        </div>
      </div>
      <div class="divider"></div>
    </div>
  </div>
{/each}
