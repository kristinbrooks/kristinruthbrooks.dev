<script>
  import Resume from '$lib/Resume.svelte'
</script>

<div class="hero w-screen min-h-screen"
     style="background-image: url('/hero-images/hero-mobile.jpg');">
  <div class="hero-overlay bg-opacity-0"></div>
  <div class="hero-content text-center text-neutral-content">
    <div class="max-w-md">
      <a href="/resume"
         class="btn btn-secondary btn-secondary-content hover:btn-secondary hover:btn-secondary-content rounded-full"
      >
        Resume
      </a>
      <a href="/portfolio"
         class="btn btn-secondary btn-secondary-content hover:btn-secondary hover:btn-secondary-content rounded-full"
      >
        Portfolio
      </a>
    </div>
  </div>
</div>

