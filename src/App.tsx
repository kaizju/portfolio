const email = "rookieslit@gmail.com";
const github = "https://github.com/kaizju";

const skills = [
  ["Web development", "PHP, JavaScript, HTML, CSS, MySQL (Intermediate)"],
  ["Java", "Beginner: calculator, attendance and booking apps"],
  ["Networking", "Cisco Packet Tracer, VLANs, routing and switching, IP addressing (Intermediate)"],
  ["Tools", "Visual Studio Code, Git, GitHub, XAMPP"],
  ["AI-assisted development", "Debugging, explaining code, planning features, starter code that I review and edit"],
  ["Design", "Canva, Figma (Beginner)"],
];

const clip = [["Caller", "Who is reporting"], ["Location", "Where it happened"], ["Incident", "What happened"], ["Problem", "Which vehicle unit is needed"]];

const certificates = [
  ["DevFest 2026 Buildathon Roadshow: Bukidnon Stop", "GDG Cagayan de Oro", "Participation, Nov 7, 2026", "devfest"],
  ["Laravel Hands-On Workshop (PHP, MySQL)", "Ethel Programming Computer Programming Services", "1-hour webinar, Sep 12, 2026", "laravel"],
  ["Next-Gen Networkers: CompTIA Network and Security", "Ethel Programming Computer Programming Services", "1-hour webinar, Sep 18, 2026", "comptia"],
  ["Time Management Course", "Simplilearn SkillUp", "Completion, Nov 23, 2026", "time-management"],
  ["Communication Skills Course", "Simplilearn SkillUp", "Completion, Sep 12, 2026", "communication"],
];

export default function App() {
  return (
    <>
      <nav>
        <a href="#about">About</a><a href="#education">Education</a><a href="#skills">Skills</a><a href="#project">Project</a>
        <a href="#training">Training</a><a href="#contact">Contact</a>
      </nav>
      <header>
        <div>
          <h1>Clyde Jamir J Mapalo</h1>
          <p className="role">Information Technology Student</p>
          <p>IT student building practical web systems that help communities work better.</p>
          <a className="button" href="#project">View my project</a>
        </div>
        <img src="/photo.jpg" alt="Clyde Jamir J Mapalo" width="300" height="300" />
      </header>
      <main>
        <section id="about">
          <h2>About me</h2>
          <p>I’m a 4th-year BSIT student at Northern Bukidnon State College. My interest in coding and how websites work led me into IT. I enjoy web apps, networking and mobile apps. Before building a solution, I try to understand how a problem happens and how it affects people. My goal is to be a web developer who builds systems for local communities.</p>
        </section>
        <section id="education">
          <h2>Education</h2>
          <dl>
            <div><dt>2023 – present</dt><dd>Tertiary: BS in Information Technology, Northern Bukidnon State College, Manolo Fortich, Bukidnon</dd></div>
            <div><dt>2017 – 2021</dt><dd>Secondary: Libona National Highschool, Crossing, Libona, Bukidnon</dd></div>
            <div><dt>2011 – 2016</dt><dd>Primary: Plantation Elementary School, Camp Philips, Agusan Canyon, Manolo Fortich, Bukidnon</dd></div>
          </dl>
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>
        <section id="project">
          <h2>HopeLine System</h2>
          <p>A capstone web app for the LDRRMO Office, completed and presented.</p>
          <ul className="clip">{clip.map(([k, v]) => <li key={k}><b>{k[0]}</b><strong>{k}</strong><span>{v}</span></li>)}</ul>
          <h3>Problem</h3>
          <p>Barangay Tankulan was clustered with other barangays and given fixed ETAs.</p>
          <h3>Solution</h3>
          <p>HopeLine monitors the ETA of every vehicle and pinpoints the incident location using photo EXIF metadata.</p>
          <h3>My role</h3>
          <p>PHP backend, database design, ETA feature, EXIF location feature and interface.</p>
          <h3>Challenges</h3>
          <p>I used OSRM to get accurate ETAs. I wrote a PHP function to read GPS coordinates from photos.</p>
          <p className="tech">Built with PHP, MySQL, HTML, CSS, JavaScript, OSRM, EXIF and Leaflet.</p>
          <a className="button" href="https://github.com/kaizju/hopeline">View code on GitHub</a>
        </section>
        <section id="training">
          <h2>Certifications and training</h2>
          <ul className="certs">{certificates.map(([t, o, d, img]) => <li key={t}><a href={`/certificates/${img}.jpg`} target="_blank" rel="noreferrer"><img src={`/certificates/${img}.jpg`} alt={`Certificate: ${t}`} loading="lazy" /></a><strong>{t}</strong><span>{o}</span><span>{d}</span></li>)}</ul>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <p>Reach me through any of these.</p>
          <ul className="contact">
            <li><a href={`mailto:${email}`}><strong>Email</strong><span>{email}</span></a></li>
            <li><a href={github} target="_blank" rel="noreferrer"><strong>GitHub</strong><span>kaizju</span></a></li>
            <li><a href="https://www.linkedin.com/in/clyde-jamir-jason-mapalo-a76b74456" target="_blank" rel="noreferrer"><strong>LinkedIn</strong><span>Clyde Jamir Mapalo</span></a></li>
          </ul>
        </section>
      </main>
    </>
  );
}