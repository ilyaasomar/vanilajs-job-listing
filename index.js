const data = [
  {
    id: 1,
    company: "Photosnap",
    logo: "./images/photosnap.svg",
    new: true,
    featured: true,
    position: "Senior Frontend Developer",
    role: "Frontend",
    level: "Senior",
    postedAt: "1d ago",
    contract: "Full Time",
    location: "USA Only",
    languages: ["HTML", "CSS", "JavaScript"],
    tools: [],
  },
  {
    id: 2,
    company: "Manage",
    logo: "./images/manage.svg",
    new: true,
    featured: true,
    position: "Fullstack Developer",
    role: "Fullstack",
    level: "Midweight",
    postedAt: "1d ago",
    contract: "Part Time",
    location: "Remote",
    languages: ["Python"],
    tools: ["React"],
  },
  {
    id: 3,
    company: "Account",
    logo: "./images/account.svg",
    new: true,
    featured: false,
    position: "Junior Frontend Developer",
    role: "Frontend",
    level: "Junior",
    postedAt: "2d ago",
    contract: "Part Time",
    location: "USA Only",
    languages: ["JavaScript"],
    tools: ["React", "Sass"],
  },
  {
    id: 4,
    company: "MyHome",
    logo: "./images/myhome.svg",
    new: false,
    featured: false,
    position: "Junior Frontend Developer",
    role: "Frontend",
    level: "Junior",
    postedAt: "5d ago",
    contract: "Contract",
    location: "USA Only",
    languages: ["CSS", "JavaScript"],
    tools: [],
  },
  {
    id: 5,
    company: "Loop Studios",
    logo: "./images/loop-studios.svg",
    new: false,
    featured: false,
    position: "Software Engineer",
    role: "Fullstack",
    level: "Midweight",
    postedAt: "1w ago",
    contract: "Full Time",
    location: "Worldwide",
    languages: ["JavaScript", "Ruby"],
    tools: ["Sass"],
  },
  {
    id: 6,
    company: "FaceIt",
    logo: "./images/faceit.svg",
    new: false,
    featured: false,
    position: "Junior Backend Developer",
    role: "Backend",
    level: "Junior",
    postedAt: "2w ago",
    contract: "Full Time",
    location: "UK Only",
    languages: ["Ruby"],
    tools: ["RoR"],
  },
  {
    id: 7,
    company: "Shortly",
    logo: "./images/shortly.svg",
    new: false,
    featured: false,
    position: "Junior Developer",
    role: "Frontend",
    level: "Junior",
    postedAt: "2w ago",
    contract: "Full Time",
    location: "Worldwide",
    languages: ["HTML", "JavaScript"],
    tools: ["Sass"],
  },
  {
    id: 8,
    company: "Insure",
    logo: "./images/insure.svg",
    new: false,
    featured: false,
    position: "Junior Frontend Developer",
    role: "Frontend",
    level: "Junior",
    postedAt: "2w ago",
    contract: "Full Time",
    location: "USA Only",
    languages: ["JavaScript"],
    tools: ["Vue", "Sass"],
  },
  {
    id: 9,
    company: "Eyecam Co.",
    logo: "./images/eyecam-co.svg",
    new: false,
    featured: false,
    position: "Full Stack Engineer",
    role: "Fullstack",
    level: "Midweight",
    postedAt: "3w ago",
    contract: "Full Time",
    location: "Worldwide",
    languages: ["JavaScript", "Python"],
    tools: ["Django"],
  },
  {
    id: 10,
    company: "The Air Filter Company",
    logo: "./images/the-air-filter-company.svg",
    new: false,
    featured: false,
    position: "Front-end Dev",
    role: "Frontend",
    level: "Junior",
    postedAt: "1mo ago",
    contract: "Part Time",
    location: "Worldwide",
    languages: ["JavaScript"],
    tools: ["React", "Sass"],
  },
];

const jobsContainer = document.querySelector(".jobs");
const jobList = document.querySelector(".job-list");
const tags = document.querySelector(".tags");
let filterKeys = [];
const filterBar = document.querySelector(".filter-bar");
const filterTagsContainer = document.querySelector(".filter-tags");
const clearBtn = document.querySelector(".clear-btn");

const renderJobs = (jobsToRender) => {
  jobsContainer.innerHTML = "";

  jobsToRender.forEach((job) => {
    const jobListDiv = jobList.cloneNode(true);

    jobListDiv.querySelector(".left-side img").src = job.logo;
    jobListDiv.querySelector(".left-side .company").textContent = job.company;
    jobListDiv.querySelector(".left-side .position").textContent = job.position;

    if (job.new) {
      const newBadge = document.createElement("span");
      newBadge.className =
        "bg-[#5ba4a4] text-white text-xs font-bold px-2 py-1 rounded-full";
      newBadge.textContent = "NEW!";
      jobListDiv.querySelector(".left-side .company").appendChild(newBadge);
    }

    if (job.featured) {
      const featuredBadge = document.createElement("span");
      featuredBadge.className =
        "bg-[#2b3939] text-white text-xs font-bold px-2 py-1 rounded-full ml-2";
      featuredBadge.textContent = "FEATURED";
      jobListDiv
        .querySelector(".left-side .company")
        .appendChild(featuredBadge);
    }

    jobListDiv.querySelector(".left-side .postedAt").textContent = job.postedAt;
    jobListDiv.querySelector(".left-side .contract").textContent = job.contract;
    jobListDiv.querySelector(".left-side .location").textContent = job.location;

    const allTags = [job.role, job.level, ...job.languages, ...job.tools];
    const tagsContainer = jobListDiv.querySelector(".tags");
    tagsContainer.innerHTML = "";

    allTags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      span.className =
        "tagSpans bg-[#effafa] text-[#5ba4a4] text-xs font-bold px-2 py-1 rounded cursor-pointer hover:bg-[#5ba4a4] hover:text-white transition-colors";
      tagsContainer.appendChild(span);

      span.addEventListener("click", () => {
        filterKeys.push(span.textContent);
        filterJobs(filterKeys);
      });
    });

    jobsContainer.appendChild(jobListDiv);
  });
};

const filterJobs = (filters) => {
  filterKeys = [...new Set(filters)];

  if (filterKeys.length > 0) {
    filterBar.classList.remove("hidden");
    filterBar.classList.add("flex");
  } else {
    filterBar.classList.add("hidden");
    filterBar.classList.remove("flex");
  }

  filterTagsContainer.innerHTML = "";
  filterKeys.forEach((key) => {
    console.log(key);
    const tagWrapper = document.createElement("div");
    tagWrapper.className =
      "flex items-center bg-[#effafa] rounded overflow-hidden";

    const label = document.createElement("span");
    label.textContent = key;
    label.className = "text-[#5ba4a4] font-bold text-sm px-2 py-1";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "×";
    removeBtn.className =
      "bg-[#5ba4a4] text-white font-bold px-2 py-1 hover:bg-[#2b3939] transition-colors";

    removeBtn.addEventListener("click", () => {
      filterKeys = filterKeys.filter((k) => k !== key);
      filterJobs(filterKeys);
    });

    tagWrapper.appendChild(label);
    tagWrapper.appendChild(removeBtn);
    filterTagsContainer.appendChild(tagWrapper);
  });

  const filteredJobs = data.filter((job) => {
    const jobTags = [job.role, job.level, ...job.languages, ...job.tools];
    return filters.every((filter) => jobTags.includes(filter));
  });

  renderJobs(filteredJobs);
};

clearBtn.addEventListener("click", () => {
  filterKeys = [];
  filterJobs(filterKeys);
});

renderJobs(data);
