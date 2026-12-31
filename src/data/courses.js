const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// price is in Rand; null means the price is still to be confirmed
const list = [
  { category: "Programmes", name: "Create With Code Series", price: 1800, desc: "The Create with Code series is designed to give learners an introduction to the exciting world of coding, helping them to explore how creative coding can be." },
  { category: "Programmes", name: "Tech Innovators Level 1", price: 4200, desc: "Covering an introduction to web development as well as an introduction to design thinking, this course helps a learner explore how technology can be used for social innovation while developing fundamentals knowledge of programming." },
  { category: "Programmes", name: "Tech Innovators Level 2", price: 5600, desc: "Going beyond the basics, this course enables a learner move from basic coding proficiency to the level where they are able to implement a basic coding project independently. The course has a strong focus on developing leadership skills and offers abundant opportunity for learners to interact with the tech industry." },
  { category: "Intro to Coding", name: "Intro to Coding: Web Pages", price: 250, desc: "Code a simple one-page website using HTML and JQuery." },
  { category: "Intro to Coding", name: "Intro to Coding: Music", price: 250, desc: "Code a song using SonicPi software on a Raspberry Pi computer." },
  { category: "Intro to Coding", name: "Intro to Coding: Animation", price: 250, desc: "Create a 2D animation using coding language JavaScript." },
  { category: "Coding Courses", name: "Create with Code: Web Pages", price: 960, desc: "Learn how the internet works and code a simple one-page website using HTML, CSS and JQuery." },
  { category: "Coding Courses", name: "Beginner JavaScript", price: 1800, desc: "Develop a basic proficiency in programming structures and methods in JavaScript so that you are able to create an interactive web application." },
  { category: "Coding Courses", name: "Beginner Front End Web Development", price: 1800, desc: "Develop a good proficiency in CSS and an understanding of web design principles so that you are able to create visually pleasing web pages." },
  { category: "Coding Courses", name: "Beginner Python", price: 1800, desc: "Develop a basic proficiency in programming principles and methods in Python." },
  { category: "Coding Courses", name: "Full Stack JavaScript", price: 1800, desc: "Develop an understanding of the front and backend development environment and basic proficiency in server side JavaScript and object-oriented programming. By the end of the course you will be able to architect an application, control flow in an application and persist and retrieve data in a database." },
  { category: "Coding Courses", name: "Website Deployment", price: 1200, desc: "Learn how to manage and deploy code to a server environment so that you can host your own web pages." },
  { category: "Projects & Events", name: "Innovation Challenge", price: 750, desc: "Work in groups to design an innovative solution to a social issue by using the design thinking process." },
  { category: "Projects & Events", name: "CodeStorm", price: 1500, desc: "Work in groups to create and present a code project that addresses a particular issue." },
  { category: "Projects & Events", name: "Hackathon", price: null, desc: "Learn how to manage and deploy code to a server environment so that you can host your own web pages." },
  { category: "Projects & Events", name: "Industry Immersion", price: 1500, desc: "Spend a week at a tech company and gain experience in industry." },
  { category: "Projects & Events", name: "Code Conversation", price: 300, desc: "Learn about tech careers from a panel of working professionals who will share their experiences with you." },
  { category: "Career Skills", name: "Presentation Skills", price: 300, desc: "Learn how to present an idea or project in a compelling manner." },
  { category: "Career Skills", name: "CV & LinkedIn", price: 300, desc: "Learn how to present your skills effectively." },
  { category: "Career Skills", name: "Networking", price: 300, desc: "Learn how to present yourself professionally when networking and put your skills to the test by attending local tech events. You will attend a training session and attend one event of your choice." },
  { category: "Career Skills", name: "Digital Communication Skills", price: 300, desc: "Learn how to communicate and collaborate in a 21st century work environment using digital workplace tools." },
  { category: "Career Skills", name: "Applying to Tertiary Studies", price: 300, desc: "Make informed decisions about your future studies." },
];

// id is what the cart stores, so renaming a course empties it from saved carts
export const courses = list.map((course) => ({ ...course, id: slug(course.name) }));

export const categories = [...new Set(courses.map((course) => course.category))];
