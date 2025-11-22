/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Vishva K",
  title: "Hi, I'm vishva",
  subTitle: emoji(
    "A passionate Full Stack Software Developer 🚀 having an experience of building Web and Mobile applications with JavaScript / Reactjs / Nodejs / React Native and some other cool libraries and frameworks."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1ofFdKF_mqscH8WvXkSObnVvC9kK7Ldlu/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/vishvakaruppusamy",
  linkedin: "https://www.linkedin.com/in/vishva-k003/",
  gmail: "vishvakaruppusamy@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    ),
    emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
    emoji(
      "⚡ Integration of third party services such as Firebase/ AWS / Digital Ocean"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Annai Higher secondary school",
      logo: require("./assets/images/harvardLogo.png"),
      subHeader: "Higher Secondary Certificate",
      duration: "Percentage : 80%",
      desc: "Batch : 2020 - 2022",
      descBullets: [
        "Completed Higher Secondary Education (HSC) in Computer Science (English Medium).",
        "HSC graduate with a solid academic base supporting my journey into engineering."
      ]
    },
    {
      schoolName: "SNS college of engineering",
      logo: require("./assets/images/sns-logo.png"),
      subHeader: "Bachelor of Science in Computer Science",
      duration: "September 2022 - April 2026",
      desc: "CGPA : 7.61 ",
      descBullets: ["Currently pursuing B.E. in Computer Science and Engineering, building strong skills in programming, software development, and problem-solving"]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "80%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "50%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "web developement intern",
      company: "Cognifyz technology",
      companylogo: require("./assets/images/exper.webp"),
      date: "may 2024 - july 2024",
      desc: "A Web Development Intern assists in designing, developing, and maintaining websites or web applications using technologies like HTML, CSS, JavaScript, and frameworks. They gain hands-on experience in coding, debugging, and optimizing web performance while collaborating with developers and designers.",
      descBullets: [
        "Completed a virtual internship program at cognifyz technology.",
      ]
    },
    // {
    //   role: "Front-End Developer",
    //   company: "Quora",
    //   companylogo: require("./assets/images/quoraLogo.png"),
    //   date: "May 2017 – May 2018",
    //   desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    // },
    // {
    //   role: "Software Engineer Intern",
    //   company: "Airbnb",
    //   companylogo: require("./assets/images/airbnbLogo.png"),
    //   date: "Jan 2015 – Sep 2015",
    //   desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    // }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "Built a fully functional project demonstrating strong technical skills, clean architecture, and practical implementation.",
  projects: [
    {
      image: require("./assets/images/tour.webp"),
      projectName: "TOUR-GUIDE website",
      projectDesc: "A responsive Tour Guide Website that showcases travel destinations, attractions, and trip details in a clean and user-friendly layout.  Built using HTML, CSS, and JavaScript to design an interactive and visually appealing travel experience.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://tour-guide-website.netlify.app/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/food.jpg"),
      projectName: "Food Ingredient Showcase website",
      projectDesc: "A responsive Food Recipe Website that lets users explore delicious dishes with step-by-step instructions.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://food-recipy-webpage.netlify.app/"
        },
        
      ]
    },
    {
      image: require("./assets/images/food.jpg"),
      projectName: "Food Ingredient Showcase website",
      projectDesc: "A responsive Food Recipe Website that lets users explore delicious dishes with step-by-step instructions.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://food-recipy-webpage.netlify.app/"
        },
        
      ]
    },
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "MICROSOFT AZURE ",
      subtitle:
        "Earned the Microsoft Azure AI Fundamentals (AI-900) certification, validating foundational knowledge of AI and cloud-based machine learning concepts.",
      image: require("./assets/images/ai.jpg"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "view Certification",
          url: "https://drive.google.com/file/d/1HLPGQLDSD6YpRx_9Sh6rcEDsCOkT8JlV/view?usp=drivesdk"
        },
        {
          name: "About Article",
          url: "https://www.linkedin.com/posts/vishva-k003_microsoft-azure-ai-share-7368995780570849292-zTpW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEDeivwByMGEtUGsYQDxgFJ1-5UKk9dQbWQ"
        }
      ]
    },
    {
      title: "PYTHON NANO-DEGREE",
      subtitle:
        "Completed the Python Nanodegree from PrepInsta with a focus on clean coding, debugging, and project-based learning.",
      image: require("./assets/images/python.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View certification",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "Cognifyz internship certification",
      subtitle: "Completed a Web Development Internship at Cognifyz Technologies, building real-world projects and strengthening front-end and back-end development skills",
      image: require("./assets/images/exper.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "view Certification", url: "https://drive.google.com/file/d/1MYblfQbG_4cvTe-JAOKoe7hBEkj6B0Z6/view?usp=drivesdk"},
        {
          name: "About cognifyz",
          url: "https://www.linkedin.com/posts/vishva-k003_snsinstitutions-sns-cognifyztechnologies-activity-7173919765185458177-CKP6?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEDeivwByMGEtUGsYQDxgFJ1-5UKk9dQbWQ"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Articles",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://www.linkedin.com/posts/vishva-k003_ratan-tata-former-chairman-of-tata-sons-activity-7250162786683527174-45Yx?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEDeivwByMGEtUGsYQDxgFJ1-5UKk9dQbWQ",
      title: "About RATAN-TATA" ,
      description:
        "Ratan Tata is an Indian industrialist, philanthropist, and former chairman of Tata Sons, known for transforming the Tata Group into a global business powerhouse and for his humble leadership and humanitarian values."
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false// Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-6382549183",
  email_address: "vishvakaruppusamy@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
