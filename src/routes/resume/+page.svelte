<script>
  import Resume from '$lib/Resume.svelte'
</script>


<Resume />
<div id="resume" class="mt-10 mb-10 ml-5 mr-5">
  <div id="resume-page-1" class="grid grid-cols-7 bg-white w-[875px] h-[1175px] p-10">
    <header class="text-3xl col-start-1 col-end-8 text-center">Kristin Brooks</header>
    <!-- left column -->
    <section class="col-start-1 col-end-4 ">
      <!-- profile/contact -->
      <section class="pt-4 pb-4">
        <div class="text-2xl text-right">Contact Info</div>
        <div class="text-center">
          <div>+1.503.961.4774</div>
          <div>kristin.ruth.brooks@gmail.com</div>
          <div>1931 N Tucker Drive, Tucson, AZ 85716</div>
          <div>kristinruthbrooks.dev</div>
        </div>
      </section>
      <!-- objective -->
      <section class="pt-4 pb-4">
        <div class="text-2xl text-right">Objective</div>
        <p>Hi! I know I just started this journey, but here is some of the stuff I've learned so
          far.
          This shows
          I have the capacity and aptitude to be a great programmer, and would I would like the
          opportunity to grow
          into an entry level position with the proper support.
        </p>
      </section>
      <!-- skills -->
      <section class="pt-4 pb-4">
        <div class="text-2xl text-right">Skills</div>
        <div class="grid grid-cols-2">
          <div>
            <div class="text-xl">Experience with:</div>
            <ul>
              <li>JavaScript</li>
              <li>Python</li>
              <li>React</li>
              <li>Django</li>
              <li>Svelte</li>
              <li>HTML</li>
              <li>CSS</li>
              <li>Tailwind</li>
              <li>Git</li>
            </ul>
          </div>
          <div>
            <div class="text-xl">Exposure to:</div>
            <ul>
              <li>Ruby</li>
              <li>Rails</li>
              <li>Rust</li>
              <li>Functional Programming</li>
            </ul>
          </div>
        </div>
      </section>
      <!-- memberships/awards -->
      <section class="pt-4 pb-4">
        <div class="text-2xl text-right">Memberships & Awards</div>
        <ul>
          <li class="pt-4 pb-4">Phi Theta Kappa Honor Society</li>
          <li class="pt-4 pb-4">Society of Women Engineers</li>
          <li class="pt-4 pb-4">Historical Society Internship Related: Interview and Profile of Dress Restoration on
            PBS
            show, Arizona
            Illustrated, November 2009; Article about Project in MAA (Museum Association of Arizona)
            Gallery, Spring 2010 Issue
          </li>
          <li class="pt-4 pb-4">Best in Show, Pima Community College Spring Fashion Show, May 2009</li>
        </ul>
      </section>
    </section>
    <!--  middle section-->
    <section class="col-start-4 col-end-5 col"></section>
    <!-- right column -->
    <section class="col-start-5 col-end-8">
      <!-- coding -->
      <section>
        <!-- joy of coding -->
        <section class="pt-4 pb-4">
          <div class="text-2xl">Joy of Coding Academy</div>
          <div>
            An online bootcamp style program headed by Dr. Emily Hill. It begins with classwork
            covering the programming fundamentals, followed by a team internship project.
          </div>
          <br />
          <div>
            <div class="text-xl">'Off Road Fun Finder' Internship</div>
            <div class="text-lg">Joined team in June 2022, Backend Lead since August 2022</div>
            <div>
              This is a team project designed for a client that is building an app to find
              motocross
              tracks in your
              area and compete on challenges with other users. I built the majority of the base
              functionality (Django and React) for the admin interface to be used by the client.
              Now,
              as the backend lead, in addition to my own tickets, I help other team members
              learn
              to
              add their features' functionality to the backend so that the endpoints are ready
              for
              the
              frontend to connect to.
            </div>
          </div>
          <br />
          <div>
            <div class="text-xl">Employee, June 2022</div>
            <div>
              Host two Q&A sessions a week and give feedback on the students' Python
              assignments.
            </div>
          </div>
        </section>
        <!-- code in place -->
        <section class="pt-4 pb-4">
          <div class="text-2xl">Code in Place</div>
          <div>
            Stanford hosted a worldwide version of their introductory Python class online for
            people to learn new skills at the start of the pandemic. It was a six week class with
            10,000 students and 800 volunteers to lead weekly discussion sessions. I made an 8-bit
            Avatar maker as my final project.
          </div>
        </section>
        <section class="pt-4 pb-4">
          <div class="text-2xl">Arizona State University</div>
          <div>Took two online introductory java programming classes.</div>
        </section>
      </section>
    </section>
  </div>

  <br />

  <div id="resume-page-2" class="grid grid-cols-7 bg-white w-[875px] h-[1175px] p-10">
    <!-- left column -->
    <section class="col-start-1 col-end-4">
      <!-- prior experience: education -->
      <section>
        <div class="text-2xl text-right">Prior Education Experience</div>
        <ul>
          <li class="pt-4 pb-4">
            <div>Associate of Applied Arts,Pima Community College</div>
            <div>Tucson, AZ</div>
            <div>Apparel Design (AAA), Engineering, and Computer Aided Design</div>
          </li>
          <li class="pt-4 pb-4">
            <div>University of Arizona</div>
            <div>Tucson, AZ</div>
            <div>Mathematics and Engineering</div>
          </li>
          <li class="pt-4 pb-4">
            <div>Portland State University</div>
            <div>Portland, OR</div>
            <div>Fine Arts and Mathematics</div>
          </li>
          <li class="pt-4 pb-4">
            <div>University of Wisconsin</div>
            <div>Madison, WI & Menomonie, WI</div>
            <div>Fine Arts, Apparel Design, and Japanese</div>
          </li>
        </ul>
      </section>
      <br />
      <!-- references -->
      <section>
        <div class="text-2xl text-right">References</div>
        <div class="pt-4 pb-4">
          <div>Emily Hill</div>
          <div>201-317-3554</div>
          <div>emily@joyofcoding.academy</div>
          <div>Mentor and Employer, Joy of Coding Academy</div>
        </div>
        <div class="pt-4 pb-4">
          <div>Chad Woolley</div>
          <div>520-861-1183</div>
          <div>thewoolleyman@gmail.com</div>
          <div>Mentor, senior engineer at GitLab</div>
        </div>
        <div class="pt-4 pb-4">
          <div>Sherri Starkey</div>
          <div>480-528-8350</div>
          <div>starkey.sherri@gmail.com</div>
          <div>Internship partner at the Arizona Historical Society</div>
        </div>
      </section>
    </section>
    <!--  middle section-->
    <section class="col-start-4 col-end-5 col"></section>
    <!-- right column -->
    <section class="col-start-5 col-end-8">
      <!-- prior experience: work -->
      <section>
        <div class="text-2xl">Prior Work Experience</div>
        <div class="pt-4 pb-4">
          <div>Embroiderer, Mr.Tee's</div>
          <div>Ran one and six head embroidery machines for shirts, hats, and custom items</div>
        </div>
        <div class="pt-4 pb-4">
          <div>Library Assistant, Secrist Middle School</div>
          <div>Ran the library, including: managing book class sets for staff, creating displays
            for events and holidays, planning and running student focused activities; re-coded the
            Scholastic Guided Reading Library in the library computer system to ease use for
            teachers
          </div>
        </div>
        <div class="pt-4 pb-4">
          <div>Math Tutor, Pima Community College</div>
          <div>Tutored basic math through multivariable calculus and differential equations</div>
        </div>
        <div class="pt-4 pb-4">
          <div>Embroiderer, Aztec Embroidery and Screenprinting</div>
          <div>Ran one head through eight head embroidery machines for shirts, hats, and custom
            items
          </div>
        </div>
        <div class="pt-4 pb-4">
          <div>Intern, Arizona Historical Society</div>
          <div>Collaborated with a partner to restore and pattern an 1883 Antique Wedding Dress from
            a
            founding Tucson family for a museum exhibit
          </div>
        </div>
      </section>

    </section>
  </div>
</div>
