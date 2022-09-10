<script>
  import Misc from '$lib/notes_link_menus/Misc.svelte'
  import AdobeXD from '$lib/notes_link_menus/AdobeXD.svelte'
  import Bibliography from '$lib/notes_link_menus/Bibliography.svelte'
  import FunctionalProgramming from '$lib/notes_link_menus/FunctionalProgramming.svelte'
  import HtmlCssDesign from '$lib/notes_link_menus/HtmlCssDesign.svelte'
  import Javascript from '$lib/notes_link_menus/Javascript.svelte'
  import Python from '$lib/notes_link_menus/Python.svelte'
  import Rails from '$lib/notes_link_menus/Rails.svelte'
  import Rust from '$lib/notes_link_menus/Rust.svelte'
  import TheoreticalComputerScience from '$lib/notes_link_menus/TheoreticalComputerScience.svelte'
  import Vue from '$lib/notes_link_menus/Vue.svelte'
</script>

<div class="collapse collapse-arrow">
  <input type="checkbox" />
  <div class="collapse-title">
    Notes
  </div>
  <div class="collapse-content">
    <Misc />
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
