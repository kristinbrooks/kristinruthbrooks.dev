<script>
  import NotesLinks from '$lib/notes_link_menus/NotesMenu.svelte'
  import clicked from '$lib/clicked.ts'
</script>

<div>
  <ul>
    <li><a on:click={clicked} href="/resume">Resume</a></li>
    <li><a on:click={clicked} href="/portfolio">Portfolio</a></li>
    <li><a on:click={clicked} href="/bibliography">Bibliography</a></li>
    <li><a on:click={clicked} href="/activities">Activities</a></li>
  </ul>
  <NotesLinks />
  <div class="divider"></div>
  <ul>
    <li><a on:click={clicked} href="/contact">Contact</a></li>
    <li><a on:click={clicked} href="/about">About Me</a></li>
  </ul>
</div>
