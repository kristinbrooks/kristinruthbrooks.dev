<script lang="ts">
  import '../app.css'
</script>


<!--<nav class="navbar w-full bg-secondary text-primary-content sticky top-0">-->
<!--  &lt;!&ndash;  TODO: button swap won't work with drawer&ndash;&gt;-->
<!--  <label for="drawer" class="btn btn-square btn-ghost drawer-button  lg:hidden">-->
<!--    <input type="checkbox" />-->
<!--    <svg xmlns="http://www.w3.org/2000/svg"-->
<!--         class="h-6 w-6 swap-on"-->
<!--         fill="none"-->
<!--         viewBox="0 0 24 24"-->
<!--         stroke="currentColor">-->
<!--      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"-->
<!--            d="M6 18L18 6M6 6l12 12" />-->
<!--    </svg>-->
<!--  </label>-->
<!--  <a class="btn btn-ghost normal-case text-xl" href="https://www.kristinruthbrooks.dev/">Home</a>-->
<!--</nav>-->

<!--<div class="drawer drawer-mobile">-->
<!--  <input id="drawer" type="checkbox" class="drawer-toggle" />-->
<!--  <div class="drawer-content flex flex-col items-center justify-center w-full">-->
<!--    &lt;!&ndash; Main page content &ndash;&gt;-->
<!--    <div class="w-9/10">-->
<!--      <slot />-->
<!--    </div>-->
<!--  </div>-->
<!--  <div class="drawer-side drop-shadow-md">-->
<!--    <label for="drawer" class="drawer-overlay"></label>-->
<!--    <div class="menu p-4 overflow-y-auto w-80 bg-base-100 text-base-content">-->
<!--      &lt;!&ndash; Sidebar content &ndash;&gt;-->
<!--      <ul>-->
<!--        <li><a href="/portfolio">Portfolio</a></li>-->
<!--        <li>-->
<!--&lt;!&ndash;      TODO: collapse not working&ndash;&gt;-->
<!--          <div class="collapse">-->
<!--            <input type="checkbox" />-->
<!--            <div class="collapse-title">-->
<!--              Notes-->
<!--            </div>-->
<!--            <div class="collapse-content">-->
<!--              <p>hello</p>-->
<!--              <a href="/notes">blah</a>-->
<!--            </div>-->
<!--          </div>-->
<!--        </li>-->
<!--        <li><a href="/bibliography">Bibliography</a></li>-->
<!--        <li><a href="/activities">Activities</a></li>-->
<!--      </ul>-->
<!--      <div class="divider"></div>-->
<!--      <ul>-->
<!--        <li><a href="/contact">Contact</a></li>-->
<!--        <li><a href="/about">About Me</a></li>-->
<!--      </ul>-->
<!--    </div>-->
<!--  </div>-->
<!--</div>-->

<div class="drawer">
  <input id="my-drawer" type="checkbox" class="drawer-toggle" />
  <div class="drawer-content flex flex-col">
    <!-- Navbar -->
    <div class="w-full navbar bg-secondary fixed t-0">
      <div class="flex-none lg:hidden">
        <label for="my-drawer" class="btn btn-square btn-ghost">
          <svg xmlns="http://www.w3.org/2000/svg"
               class="h-6 w-6 swap-off"
               fill="none"
               viewBox="0 0 24 24"
               stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
      </div>
      <div class="flex-1 px-2 mx-2">Navbar Title</div>
      <div class="flex-none hidden lg:block">
        <ul class="menu menu-horizontal">
          <!-- Navbar menu content here -->
          <li><a>Navbar Item 1</a></li>
          <li><a>Navbar Item 2</a></li>
        </ul>
      </div>
    </div>
    <!-- Page content here -->
    <div class="flex flex-col items-center justify-center w-full">
      <div class="w-9/10 pt-20 min-h-screen">
        <slot />
      </div>
      <footer class="footer p-4 bg-neutral text-neutral-content mt-auto">
        <div class="grid gap-3 grid-flow-col">
          <a href="https://www.facebook.com/himemiyaanthy">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                 class="fill-current">
              <path
                d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
            </svg>
          </a>
          <a href="https://twitter.com/kristinCoder">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                 class="fill-current">
              <path
                d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
            </svg>
          </a>
          <a href="https://discord.com/users/653115937679081494">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 71 55"
                 class="fill-current">
              <path
                d="M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.440769 45.4204 0.525289C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.525289C25.5141 0.443589 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978ZM23.7259 37.3253C20.2276 37.3253 17.3451 34.1136 17.3451 30.1693C17.3451 26.225 20.1717 23.0133 23.7259 23.0133C27.308 23.0133 30.1626 26.2532 30.1066 30.1693C30.1066 34.1136 27.28 37.3253 23.7259 37.3253ZM47.3178 37.3253C43.8196 37.3253 40.9371 34.1136 40.9371 30.1693C40.9371 26.225 43.7636 23.0133 47.3178 23.0133C50.9 23.0133 53.7545 26.2532 53.6986 30.1693C53.6986 34.1136 50.9 37.3253 47.3178 37.3253Z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/kristinrbrooks/">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                 class="fill-current">
              <path
                d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
          <a href="https://github.com/kristinbrooks">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                 class="fill-current">
              <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a href="https://gitlab.com/kristinbrooks">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                 viewBox="-.1 .5 960.1 923.7"
                 class="fill-current">
              <path
                d="m958.9 442.4c1.1 26.1-2 52.1-9.2 77.2-7.1 25.1-18.3 48.8-33.1 70.3a240.43 240.43 0 0 1 -53.6 56.2l-.5.4-199.9 149.8-98.3 74.5-59.9 45.2c-3.5 2.7-7.4 4.7-11.5 6.1s-8.5 2.1-12.9 2.1c-4.3 0-8.7-.7-12.8-2.1s-8-3.4-11.5-6.1l-59.9-45.2-98.3-74.5-198.7-148.9-1.2-.8-.4-.4c-20.9-15.7-39-34.7-53.8-56.2s-26-45.3-33.2-70.4c-7.2-25.1-10.3-51.2-9.2-77.3 1.2-26.1 6.5-51.8 15.8-76.2l1.3-3.5 130.7-340.5q1-2.5 2.4-4.8 1.3-2.3 3.1-4.3 1.7-2.1 3.7-3.9 2-1.7 4.2-3.2c3.1-1.9 6.3-3.3 9.8-4.1 3.4-.9 7-1.3 10.5-1.1 3.6.2 7.1.9 10.4 2.2 3.3 1.2 6.5 3 9.3 5.2q2 1.7 3.9 3.6 1.8 2 3.2 4.3 1.5 2.2 2.6 4.7 1.1 2.4 1.8 5l88.1 269.7h356.6l88.1-269.7q.7-2.6 1.9-5 1.1-2.4 2.6-4.7 1.4-2.2 3.2-4.2 1.8-2 3.9-3.7c2.8-2.2 5.9-3.9 9.2-5.2 3.4-1.2 6.9-1.9 10.4-2.1 3.6-.2 7.1.1 10.6 1 3.4.9 6.7 2.3 9.7 4.2q2.3 1.4 4.3 3.2 2 1.7 3.7 3.8 1.7 2.1 3.1 4.4 1.3 2.3 2.3 4.8l130.5 340.6 1.3 3.5c9.3 24.3 14.6 50 15.7 76.1z" />
            </svg>
          </a>
        </div>
        <div class="md:justify-self-end">
          <p>Copyright © 2022</p>
        </div>
      </footer>
    </div>
  </div>
  <div class="drawer-side">
    <label for="my-drawer" class="drawer-overlay"></label>
    <div class="menu p-4 overflow-y-auto w-80 bg-base-100">
      <div>
        <label for="my-drawer" class="btn btn-square btn-ghost">
          <svg xmlns="http://www.w3.org/2000/svg"
               class="h-6 w-6 swap-on"
               fill="none"
               viewBox="0 0 24 24"
               stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M6 18L18 6M6 6l12 12" />
          </svg>
      </div>
      <!-- Sidebar content here -->
      <ul>
        <li><a href="/portfolio">Portfolio</a></li>
        <li>
          <!--      TODO: collapse not working-->
          <div class="collapse">
            <input type="checkbox" />
            <div class="collapse-title">
              Notes
            </div>
            <div class="collapse-content">
              <p>hello</p>
              <a href="/notes">blah</a>
            </div>
          </div>
        </li>
        <li><a href="/bibliography">Bibliography</a></li>
        <li><a href="/activities">Activities</a></li>
      </ul>
      <div class="divider"></div>
      <ul>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/about">About Me</a></li>
      </ul>
    </div>
  </div>
</div>
