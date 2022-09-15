<div class="card laptop:card-side bg-accent shadow-xl m-5 max-w-[475px] laptop:max-w-screen-laptop">
  <section class="p-10 divide-x laptop:w-1/2">
    <div class="grid grid-cols-3">
      <div class="font-bold">Name:</div>
      <div class="col-span-2 text-right text-primary">Kristin Brooks</div>
      <div class="font-bold mt-2">Phone:</div>
      <div class="col-span-2 text-right mt-2 text-primary">+1.503.961.4774</div>
      <div class="font-bold mt-2">Email:</div>
      <div class="col-span-2 text-right text-sm tablet:text-base mt-2 text-primary">
        kristin.ruth.brooks@gmail.com
      </div>
      <div class="font-bold mt-2">Location:</div>
      <div class="col-span-2 text-right mt-2 text-primary">Tucson, AZ</div>
      <div class="font-bold mt-2">GitLab:</div>
      <a class="col-span-2 text-right mt-2 text-primary hover:text-primary-focus underline"
         href="https://gitlab.com/kristinbrooks"
         target="_blank"
      >
        kristinbrooks
      </a>
      <div class="font-bold mt-2">GitHub:</div>
      <a class="col-span-2 text-right mt-2 text-primary hover:text-primary-focus underline"
         href="https://github.com/kristinbrooks"
         target="_blank"
      >
        kristinbrooks
      </a>
      <div class="font-bold mt-2">LinkedIn:</div>
      <a class="col-span-2 text-right mt-2 text-primary hover:text-primary-focus underline"
         href="https://www.linkedin.com/in/kristinrbrooks/"
         target="_blank"
      >
        kristinrbrooks
      </a>
      <div class="font-bold mt-2">Discord:</div>
      <a class="col-span-2 text-right mt-2 text-primary hover:text-primary-focus underline"
         href="https://discord.com/users/653115937679081494"
         target="_blank"
      >
        ktown
      </a>
      <div class="font-bold mt-2">FaceBook:</div>
      <a class="col-span-2 text-right mt-2 text-primary hover:text-primary-focus underline"
         href="https://www.facebook.com/himemiyaanthy"
         target="_blank"
      >
        Kristin Brooks
      </a>
      <div class="font-bold mt-2">Twitter:</div>
      <a class="col-span-2 text-right mt-2 text-primary hover:text-primary-focus underline"
         href="https://twitter.com/kristinCoder"
         target="_blank"
      >
        kristinCoder
      </a>
    </div>
  </section>
  <!--  TODO: this line is throwing an error? -->
  <div class="divider laptop:divider-horizontal before:bg-secondary-focus after:bg-secondary-focus"></div>
  <section class="card-body laptop:w-1/2">
    <h2 class="card-title pb-3">Send me a Note...</h2>
    <form name="contact" method="POST" data-netlify="true">
      <label>Your Name:</label>
      <input type="text"
             placeholder="Type here"
             class="input input-bordered input-primary bg-accent w-full mt-1 mb-2"
      />
      <label>Your Email:</label>
      <input type="email"
             placeholder="Type here"
             class="input input-bordered input-primary bg-accent w-full mt-1 mb-2"
      />
      <label>Message: </label>
      <textarea name="message"
                placeholder="What would you like to tell me ..."
                class="textarea textarea-bordered textarea-primary bg-accent w-full mt-1 mb-2"
      >
      </textarea>
      <div class="grid justify-end">
        <!--  TODO: this line is throwing an error? -->
        <button type="submit" class="btn btn-secondary">Send</button>
      </div>
    </form>
  </section>
</div>
