<script>
  import AdobeXD from '$lib/notes_link_menus/AdobeXD.svelte'
  import Bibliography from '$lib/notes_link_menus/Bibliography.svelte'
  import FunctionalProgramming from '$lib/notes_link_menus/FunctionalProgramming.svelte'
  import Javascript from '$lib/notes_link_menus/Javascript.svelte'
  import Python from '$lib/notes_link_menus/Python.svelte'
  import Rails from '$lib/notes_link_menus/Rails.svelte'
  import Rust from '$lib/notes_link_menus/Rust.svelte'
  import TheoreticalComputerScience from '$lib/notes_link_menus/TheoreticalComputerScience.svelte'
  import Vue from '$lib/notes_link_menus/Vue.svelte'
  import HtmlCssDesign from '$lib/notes_link_menus/HtmlCssDesign.svelte'
</script>

<div class="collapse collapse-arrow">
  <input type="checkbox" />
  <div class="collapse-title">
    Notes
  </div>
  <div class="collapse-content">
    <ul>
      <li><a href="/notes/algorithms.md">Algorithms</a></li>
      <li><a href="/notes/apis_routes.md">APIs & Routes</a></li>
      <li><a href="/notes/authentication.md">Authentication</a></li>
      <li><a href="/notes/backend_basics.md">Backend Basics</a></li>
      <li><a href="/notes/command_line.md">Command Line</a></li>
      <li><a href="/notes/data_associations.md">Data Associations</a></li>
      <li><a href="/notes/databases.md">Databases</a></li>
      <li><a href="/notes/git.md">Git</a></li>
      <li><a href="/notes/hash_tables.md">Hash Tables</a></li>
      <li><a href="/notes/how_to_become_a_dev.md">How to Become a Dev</a></li>
      <li><a href="/notes/how_to_debug.md">Debugging</a></li>
      <li><a href="/notes/jamstack.md">Jamstack</a></li>
      <li><a href="/notes/jetbrains.md">Jetbrains</a></li>
      <li><a href="/notes/keyboard_shortcuts.md">Keyboard Shortcuts</a></li>
      <li><a href="/notes/package_managers.md">Package Managers</a></li>
      <li><a href="/notes/recursion.md">Recursion</a></li>
      <li><a href="/notes/regular_expressions.md">Regular Expressions</a></li>
      <li><a href="/notes/types_of_programming.md">Programming Paradigms</a></li>
    </ul>
    <AdobeXD />
    <Bibliography />
    <FunctionalProgramming />
    <HtmlCssDesign />
    <Javascript />
    <Python />
    <Rails />
    <Rust />
    <TheoreticalComputerScience />
    <Vue />
  </div>
</div>
