<script>
  // import Portfolio from '$lib/Portfolio.svelte'
  import GitPodButton from '$lib/GitPodButton.svelte'
</script>

<!--<Portfolio />-->
<div class="bg-base-300 w-screen -pt-12">
  <div class="text-5xl p-4 pl-10">Portfolio</div>

    <div class="card w-96 bg-base-100 shadow-xl">
      <figure><img src="https://placeimg.com/400/225/arch" alt="Shoes" /></figure>
      <div class="card-body">
        <h2 class="card-title">Hush Hush Kleine Hex</h2>
        <p>If a dog chews shoes whose shoes does he choose?</p>
        <div class="card-actions justify-end">
          <a href="https://gitpod.io/#https://gitlab.com/kristinbrooks/Hush-Hush-Keine-Hexe"
             target="_blank"
          >
            <GitPodButton />
          </a>
        </div>
      </div>
    </div>

      <br />

      <div>
        <p>YelpCamp</p>
        <a href="https://cryptic-meadow-28195.herokuapp.com/" target="_blank">Link</a>
        <p>something broke since it was posted --- need to fix</p>
      </div>

      <br />

      <div>
        <p>8 Bit Avatar</p>
        <div class="video-container">
          <iframe width="560" height="315" src="https://www.youtube.com/embed/jMF4NbWA0xc"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen>

          </iframe>
        </div>
        <a href="https://gitpod.io/#https://gitlab.com/kristinbrooks/eight-bit-avatar-gui"
           target="_blank"
        >
          <GitPodButton />
        </a>
      </div>

      <br />

      <div>
        <p>Flanderizer</p>
        <a href="https://upbeat-beaver-f4f7ac.netlify.app/" target="_blank">Link</a>
      </div>

      <br />

      <div>
        <p>Frontend Mentor</p>
        <a href="https://www.frontendmentor.io/home/my-challenges?tab=completed"
           target="_blank">Link</a>
      </div>

      <br />

      <div>
        <p>Off Road Fun Finder</p>
        <a href="https://offroadfunfinder.com/login" target="_blank">Link</a>
      </div>
    </div>
