<script lang="ts">
  import '../app.css'
  import Sidebar from '../lib/SidebarMenu.svelte'
  import Footer from '$lib/Footer.svelte'
</script>


<div class="drawer">
  <input id="my-drawer" type="checkbox" class="drawer-toggle" />
  <div class="drawer-content flex flex-col">
    <!-- Navbar -->
    <div class="w-full navbar bg-secondary fixed t-0 drop-shadow-md">
      <div class="flex-none lg:hidden">
        <label for="my-drawer" class="btn btn-square btn-ghost">
          <svg xmlns="http://www.w3.org/2000/svg"
               class="h-8 w-8"
               fill="none"
               viewBox="0 0 24 24"
               stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
      </div>
      <div class="text-xl btn btn-ghost">
        <a href="/">Home</a>
      </div>
      <div class="flex-none hidden laptop:visible">
        <ul class="menu menu-horizontal">
          <!-- Navbar menu content here -->
          <li><a>Navbar Item 1</a></li>
          <li><a>Navbar Item 2</a></li>
        </ul>
      </div>
    </div>
    <!-- Page content here -->
    <div class="flex flex-col items-center justify-center w-full">
      <main class="w-9/10 pt-20 min-h-screen">
        <slot />
      </main>
      <Footer />
    </div>
  </div>
  <div class="drawer-side">
    <label for="my-drawer" class="drawer-overlay"></label>
    <div class="menu p-4 overflow-y-auto w-80 bg-base-100 text-xl">
      <div>
        <label for="my-drawer" class="btn btn-square btn-ghost float-right">
          <svg xmlns="http://www.w3.org/2000/svg"
               class="h-8 w-8 swap-on"
               fill="none"
               viewBox="0 0 24 24"
               stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M6 18L18 6M6 6l12 12" />
          </svg>
        </label>
      </div>
      <!-- Sidebar content here -->
      <div class="text-md">
        <Sidebar />
      </div>
    </div>
  </div>
</div>
