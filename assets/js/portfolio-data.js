// 1. DATA EXPERIENCE & EDUCATION
const portfolioData = {
  education: [
    {
      period: "Aug 2022 - Nov 2024",
      title: "Computer Science",
      institution: "Bina Nusantara University",
      description: "GPA: 3.75/4.00",
    },
    {
      period: "Jul 2018 - Aug 2021",
      title: "Computer Engineering",
      institution: "Vocational School IPB University",
      description: "GPA: 3.23/4.00",
    },
    {
      period: "Jul 2015 - Apr 2018",
      title: "Science",
      institution: "Senior High School 45 Jakarta",
      description: "",
    },
  ],
  experience: [
    {
      period: "Jun 2026 - Present",
      title: "Technical Consultant",
      company: "PT. Metrodata Electronics, Tbk",
      description: "",
    },
    {
      period: "Mar 2022 - Jun 2026",
      title: "Oracle Developer",
      company: "PT. Tri Sapta Jaya",
      description: "",
    },
    {
      period: "Feb 2021 - Apr 2021",
      title: "Junior IoT Developer",
      company: "XCamp PT XL Axiata",
      description: "Create The System Design Structure of Rain Gauge on River in Jakarta Based on IoT",
    },
  ],
  projects: [
    {
      title: "Rancang Bangun Sistem Pengukur Curah Hujan IoT",
      category: "Internet of Things Device",
      image: "../assets/img/projects/rain-gauge-1.jpg",
      link: "https://bit.ly/3mkL1CH",
    },
    {
      title: "Lampu Taman Otomatis, Kontrol Manual, dan Monitoring Lampu",
      category: "Internet of Things Device",
      image: "../assets/img/projects/embedded-system.png",
      link: "https://bit.ly/3B9xxO7",
    },
    {
      title: "Techlife",
      category: "Front-end Web",
      image: "../assets/img/projects/techlife.png",
      link: "", // Kosongkan jika tidak ada link eksternal
    },
  ],
  certificates: [
    {
      title: "SQL",
      image: "../assets/img/certificate/sql-1.jpg",
      date: "August 27, 2021",
    },
    {
      title: "Javascript",
      image: "../assets/img/certificate/javascript-1.jpg",
      date: "August 20, 2021",
    },
    {
      title: "HTML5 & CSS3",
      image: "../assets/img/certificate/html-css-1.jpg",
      date: "August 11, 2021",
    },
    {
      title: "CCNAv7: Switching, Routing, and Wireless Essentials",
      image: "../assets/img/certificate/CCNA3.jpg",
      date: "July 4, 2020",
    },
    {
      title: "CCNA: Introduction to Cybersecurity",
      image: "../assets/img/certificate/CCNA2.jpg",
      date: "February 2, 2020",
    },
    {
      title: "CCNA Routing and Switching: Introduction to Networks",
      image: "../assets/img/certificate/CCNA1.jpg",
      date: "September 4, 2019",
    },
  ],
};

// 2. FUNGSI RENDER OTOMATIS KE HTML
document.addEventListener("DOMContentLoaded", () => {
  // Render Education
  const eduContainer = document.getElementById("education-list");
  if (eduContainer) {
    eduContainer.innerHTML = portfolioData.education
      .map(
        (item) => `
      <li>
        <div class="title">${item.period}</div>
        <div class="details">
          <h5>${item.title}</h5>
          <small class="fg-theme">${item.institution}</small>
          ${item.description ? `<p>${item.description}</p>` : ""}
        </div>
      </li>
    `,
      )
      .join("");
  }

  // Render Experience
  const expContainer = document.getElementById("experience-list");
  if (expContainer) {
    expContainer.innerHTML = portfolioData.experience
      .map(
        (item) => `
      <li>
        <div class="title">${item.period}</div>
        <div class="details">
          <h5>${item.title}</h5>
          <small class="fg-theme">${item.company}</small>
          ${item.description ? `<p>${item.description}</p>` : ""}
        </div>
      </li>
    `,
      )
      .join("");
  }

  // Render Projects
  const projContainer = document.getElementById("projects-list");
  if (projContainer) {
    projContainer.innerHTML = portfolioData.projects
      .map(
        (item) => `
      <div class="col-md-6 col-lg-4 wow fadeInUp">
        <div class="card">
          <div class="img-place" data-src="${item.image}" data-fancybox data-caption="<h5 class='fg-theme'>${item.title}</h5> <p>${item.category}</p>">
            <img src="${item.image}" alt="${item.title}" />
          </div>
          <div class="caption">
            <a href="javascript:void(0)" class="post-category">${item.category}</a>
            ${item.link ? `<a href="${item.link}" class="post-title" target="_blank">${item.title}</a>` : `<a class="post-title">${item.title}</a>`}
          </div>
        </div>
      </div>
    `,
      )
      .join("");
  }

  // Render Certificates
  const certContainer = document.getElementById("certificates-list");
  if (certContainer) {
    certContainer.innerHTML = portfolioData.certificates
      .map(
        (item) => `
      <div class="col-md-6 col-lg-4 wow fadeInUp">
        <div class="card">
          <div class="img-place" data-src="${item.image}" data-fancybox data-caption="<h5 class='fg-theme'>${item.title}</h5> <p>Certificate</p>">
            <img src="${item.image}" alt="${item.title}" />
            <div class="caption">
              <a href="javascript:void(0)" class="post-category">Certificate</a>
              <a href="javascript:void(0)" class="post-title">${item.title}</a>
              <span class="post-date"><span class="sr-only">Published on</span> ${item.date}</span>
            </div>
          </div>
        </div>
      </div>
    `,
      )
      .join("");
  }

  if (typeof WOW === "function") {
    new WOW().init();
  }
});
