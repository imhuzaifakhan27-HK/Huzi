// Add your files here. CONTACT_ENDPOINT: paste your Formspree form URL.
const CONTACT_ENDPOINT = "";
const DATA = {
 "pdfs": [
  {
   "file": "pdfs/html-page-structure.pdf",
   "title": "HTML: Page structure",
   "cat": "HTML",
   "desc": "Start with a doctype, then html, head and body."
  },
  {
   "file": "pdfs/html-semantic-tags.pdf",
   "title": "HTML: Semantic tags",
   "cat": "HTML",
   "desc": "Use header, nav, main, article and footer to describe content."
  },
  {
   "file": "pdfs/html-links.pdf",
   "title": "HTML: Links",
   "cat": "HTML",
   "desc": "The a element uses href to set the destination."
  },
  {
   "file": "pdfs/html-images.pdf",
   "title": "HTML: Images",
   "cat": "HTML",
   "desc": "Set src, and describe the picture in alt."
  },
  {
   "file": "pdfs/html-forms.pdf",
   "title": "HTML: Forms",
   "cat": "HTML",
   "desc": "Connect each label to an input so it is easy to use."
  },
  {
   "file": "pdfs/html-tables.pdf",
   "title": "HTML: Tables",
   "cat": "HTML",
   "desc": "Use tables for data, with th cells for headings."
  },
  {
   "file": "pdfs/html-meta-tags.pdf",
   "title": "HTML: Meta tags",
   "cat": "HTML",
   "desc": "The viewport meta tag helps pages fit phones."
  },
  {
   "file": "pdfs/css-selectors.pdf",
   "title": "CSS: Selectors",
   "cat": "CSS",
   "desc": "Target elements by tag, .class or #id."
  },
  {
   "file": "pdfs/css-box-model.pdf",
   "title": "CSS: Box model",
   "cat": "CSS",
   "desc": "Each box has content, padding, border and margin."
  },
  {
   "file": "pdfs/css-flexbox.pdf",
   "title": "CSS: Flexbox",
   "cat": "CSS",
   "desc": "Arrange items along one axis with display:flex."
  },
  {
   "file": "pdfs/css-grid.pdf",
   "title": "CSS: Grid",
   "cat": "CSS",
   "desc": "Arrange rows and columns with display:grid."
  },
  {
   "file": "pdfs/css-media-queries.pdf",
   "title": "CSS: Media queries",
   "cat": "CSS",
   "desc": "Apply styles only at chosen screen widths."
  },
  {
   "file": "pdfs/css-variables.pdf",
   "title": "CSS: Variables",
   "cat": "CSS",
   "desc": "Define --name once and read it with var(--name)."
  },
  {
   "file": "pdfs/css-transitions.pdf",
   "title": "CSS: Transitions",
   "cat": "CSS",
   "desc": "Animate property changes smoothly over a set time."
  },
  {
   "file": "pdfs/javascript-variables.pdf",
   "title": "JavaScript: Variables",
   "cat": "JavaScript",
   "desc": "Use const by default and let for values that change."
  },
  {
   "file": "pdfs/javascript-functions.pdf",
   "title": "JavaScript: Functions",
   "cat": "JavaScript",
   "desc": "Functions take inputs and return a result."
  },
  {
   "file": "pdfs/javascript-arrays.pdf",
   "title": "JavaScript: Arrays",
   "cat": "JavaScript",
   "desc": "map, filter and reduce process lists."
  },
  {
   "file": "pdfs/javascript-objects.pdf",
   "title": "JavaScript: Objects",
   "cat": "JavaScript",
   "desc": "Objects store values under named keys."
  },
  {
   "file": "pdfs/javascript-dom.pdf",
   "title": "JavaScript: DOM",
   "cat": "JavaScript",
   "desc": "querySelector finds elements on the page."
  },
  {
   "file": "pdfs/javascript-events.pdf",
   "title": "JavaScript: Events",
   "cat": "JavaScript",
   "desc": "addEventListener runs code when a user acts."
  },
  {
   "file": "pdfs/javascript-promises.pdf",
   "title": "JavaScript: Promises",
   "cat": "JavaScript",
   "desc": "async and await make asynchronous code easier to read."
  },
  {
   "file": "pdfs/python-syntax.pdf",
   "title": "Python: Syntax",
   "cat": "Python",
   "desc": "Indentation defines blocks of code."
  },
  {
   "file": "pdfs/python-lists.pdf",
   "title": "Python: Lists",
   "cat": "Python",
   "desc": "Lists are ordered and can be changed."
  },
  {
   "file": "pdfs/python-dictionaries.pdf",
   "title": "Python: Dictionaries",
   "cat": "Python",
   "desc": "Dictionaries map keys to values."
  },
  {
   "file": "pdfs/python-functions.pdf",
   "title": "Python: Functions",
   "cat": "Python",
   "desc": "Define functions with def and return results."
  },
  {
   "file": "pdfs/python-loops.pdf",
   "title": "Python: Loops",
   "cat": "Python",
   "desc": "for loops walk through any sequence."
  },
  {
   "file": "pdfs/python-files.pdf",
   "title": "Python: Files",
   "cat": "Python",
   "desc": "A with block closes the file automatically."
  },
  {
   "file": "pdfs/python-errors.pdf",
   "title": "Python: Errors",
   "cat": "Python",
   "desc": "Catch expected errors with try and except."
  },
  {
   "file": "pdfs/c-first-program.pdf",
   "title": "C: First program",
   "cat": "C",
   "desc": "Execution starts in main."
  },
  {
   "file": "pdfs/c-data-types.pdf",
   "title": "C: Data types",
   "cat": "C",
   "desc": "int, float and char hold different values."
  },
  {
   "file": "pdfs/c-pointers.pdf",
   "title": "C: Pointers",
   "cat": "C",
   "desc": "A pointer stores the address of a variable."
  },
  {
   "file": "pdfs/c-arrays.pdf",
   "title": "C: Arrays",
   "cat": "C",
   "desc": "Array indexes start at zero."
  },
  {
   "file": "pdfs/c-strings.pdf",
   "title": "C: Strings",
   "cat": "C",
   "desc": "A C string ends with a null character."
  },
  {
   "file": "pdfs/c-structs.pdf",
   "title": "C: Structs",
   "cat": "C",
   "desc": "A struct groups related fields."
  },
  {
   "file": "pdfs/c-memory.pdf",
   "title": "C: Memory",
   "cat": "C",
   "desc": "Every successful malloc needs a matching free."
  },
  {
   "file": "pdfs/cpp-classes.pdf",
   "title": "C++: Classes",
   "cat": "C++",
   "desc": "Classes combine data and functions."
  },
  {
   "file": "pdfs/cpp-references.pdf",
   "title": "C++: References",
   "cat": "C++",
   "desc": "A reference is another name for an existing object."
  },
  {
   "file": "pdfs/cpp-vectors.pdf",
   "title": "C++: Vectors",
   "cat": "C++",
   "desc": "std::vector is a resizable array."
  },
  {
   "file": "pdfs/cpp-inheritance.pdf",
   "title": "C++: Inheritance",
   "cat": "C++",
   "desc": "A derived class reuses a base class."
  },
  {
   "file": "pdfs/cpp-templates.pdf",
   "title": "C++: Templates",
   "cat": "C++",
   "desc": "Templates write code that works with many types."
  },
  {
   "file": "pdfs/cpp-smart-pointers.pdf",
   "title": "C++: Smart pointers",
   "cat": "C++",
   "desc": "unique_ptr frees its object automatically."
  },
  {
   "file": "pdfs/cpp-maps.pdf",
   "title": "C++: Maps",
   "cat": "C++",
   "desc": "std::map stores key and value pairs in key order."
  },
  {
   "file": "pdfs/java-basics.pdf",
   "title": "Java: Basics",
   "cat": "Java",
   "desc": "Java code is organised into classes."
  },
  {
   "file": "pdfs/java-objects.pdf",
   "title": "Java: Objects",
   "cat": "Java",
   "desc": "Create an object with the new keyword."
  },
  {
   "file": "pdfs/java-interfaces.pdf",
   "title": "Java: Interfaces",
   "cat": "Java",
   "desc": "An interface lists what a class must do."
  },
  {
   "file": "pdfs/java-exceptions.pdf",
   "title": "Java: Exceptions",
   "cat": "Java",
   "desc": "Use try and catch to handle failures."
  },
  {
   "file": "pdfs/java-collections.pdf",
   "title": "Java: Collections",
   "cat": "Java",
   "desc": "ArrayList and HashMap are common containers."
  },
  {
   "file": "pdfs/java-strings.pdf",
   "title": "Java: Strings",
   "cat": "Java",
   "desc": "Compare text with equals, not ==."
  },
  {
   "file": "pdfs/java-inheritance.pdf",
   "title": "Java: Inheritance",
   "cat": "Java",
   "desc": "extends lets one class build on another."
  },
  {
   "file": "pdfs/php-basics.pdf",
   "title": "PHP: Basics",
   "cat": "PHP",
   "desc": "PHP runs on the server and variables begin with $."
  },
  {
   "file": "pdfs/php-arrays.pdf",
   "title": "PHP: Arrays",
   "cat": "PHP",
   "desc": "Arrays can use numbers or names as keys."
  },
  {
   "file": "pdfs/php-forms.pdf",
   "title": "PHP: Forms",
   "cat": "PHP",
   "desc": "Validate everything read from $_POST."
  },
  {
   "file": "pdfs/php-sessions.pdf",
   "title": "PHP: Sessions",
   "cat": "PHP",
   "desc": "session_start keeps data between requests."
  },
  {
   "file": "pdfs/php-databases.pdf",
   "title": "PHP: Databases",
   "cat": "PHP",
   "desc": "Use PDO with prepared statements."
  },
  {
   "file": "pdfs/php-passwords.pdf",
   "title": "PHP: Passwords",
   "cat": "PHP",
   "desc": "Store only hashes made by password_hash."
  },
  {
   "file": "pdfs/php-includes.pdf",
   "title": "PHP: Includes",
   "cat": "PHP",
   "desc": "require loads another PHP file into a script."
  },
  {
   "file": "pdfs/sql-select.pdf",
   "title": "SQL: SELECT",
   "cat": "SQL",
   "desc": "SELECT reads columns from a table."
  },
  {
   "file": "pdfs/sql-where.pdf",
   "title": "SQL: WHERE",
   "cat": "SQL",
   "desc": "WHERE keeps only matching rows."
  },
  {
   "file": "pdfs/sql-join.pdf",
   "title": "SQL: JOIN",
   "cat": "SQL",
   "desc": "JOIN combines related tables."
  },
  {
   "file": "pdfs/sql-insert.pdf",
   "title": "SQL: INSERT",
   "cat": "SQL",
   "desc": "INSERT INTO adds new rows."
  },
  {
   "file": "pdfs/sql-update.pdf",
   "title": "SQL: UPDATE",
   "cat": "SQL",
   "desc": "Always check the WHERE clause before UPDATE."
  },
  {
   "file": "pdfs/sql-group-by.pdf",
   "title": "SQL: GROUP BY",
   "cat": "SQL",
   "desc": "GROUP BY summarises rows that share a value."
  },
  {
   "file": "pdfs/sql-indexes.pdf",
   "title": "SQL: Indexes",
   "cat": "SQL",
   "desc": "Indexes speed up searches but add work to writes."
  },
  {
   "file": "pdfs/web-development-frontend.pdf",
   "title": "Web Development: Frontend",
   "cat": "Web Development",
   "desc": "HTML, CSS and JavaScript run in the browser."
  },
  {
   "file": "pdfs/web-development-backend.pdf",
   "title": "Web Development: Backend",
   "cat": "Web Development",
   "desc": "Servers handle data, rules and accounts."
  },
  {
   "file": "pdfs/web-development-http.pdf",
   "title": "Web Development: HTTP",
   "cat": "Web Development",
   "desc": "GET reads data and POST sends data."
  },
  {
   "file": "pdfs/web-development-https.pdf",
   "title": "Web Development: HTTPS",
   "cat": "Web Development",
   "desc": "HTTPS encrypts traffic between browser and server."
  },
  {
   "file": "pdfs/web-development-apis.pdf",
   "title": "Web Development: APIs",
   "cat": "Web Development",
   "desc": "An API lets programs exchange data."
  },
  {
   "file": "pdfs/web-development-hosting.pdf",
   "title": "Web Development: Hosting",
   "cat": "Web Development",
   "desc": "GitHub Pages serves static files only."
  },
  {
   "file": "pdfs/web-development-accessibility.pdf",
   "title": "Web Development: Accessibility",
   "cat": "Web Development",
   "desc": "Pages should work with a keyboard and screen reader."
  },
  {
   "file": "pdfs/software-engineering-requirements.pdf",
   "title": "Software Engineering: Requirements",
   "cat": "Software Engineering",
   "desc": "Agree what to build before building it."
  },
  {
   "file": "pdfs/software-engineering-git.pdf",
   "title": "Software Engineering: Git",
   "cat": "Software Engineering",
   "desc": "Commits record the history of a project."
  },
  {
   "file": "pdfs/software-engineering-testing.pdf",
   "title": "Software Engineering: Testing",
   "cat": "Software Engineering",
   "desc": "Automated tests catch broken behaviour early."
  },
  {
   "file": "pdfs/software-engineering-code-review.pdf",
   "title": "Software Engineering: Code review",
   "cat": "Software Engineering",
   "desc": "A second reader finds mistakes and shares knowledge."
  },
  {
   "file": "pdfs/software-engineering-agile.pdf",
   "title": "Software Engineering: Agile",
   "cat": "Software Engineering",
   "desc": "Deliver small pieces and gather feedback."
  },
  {
   "file": "pdfs/software-engineering-documentation.pdf",
   "title": "Software Engineering: Documentation",
   "cat": "Software Engineering",
   "desc": "Explain how to run and use the project."
  },
  {
   "file": "pdfs/computer-science-algorithms.pdf",
   "title": "Computer Science: Algorithms",
   "cat": "Computer Science",
   "desc": "An algorithm is a finite list of clear steps."
  },
  {
   "file": "pdfs/computer-science-big-o.pdf",
   "title": "Computer Science: Big O",
   "cat": "Computer Science",
   "desc": "Big O describes how cost grows with input size."
  },
  {
   "file": "pdfs/computer-science-stacks.pdf",
   "title": "Computer Science: Stacks",
   "cat": "Computer Science",
   "desc": "A stack removes the newest item first."
  },
  {
   "file": "pdfs/computer-science-queues.pdf",
   "title": "Computer Science: Queues",
   "cat": "Computer Science",
   "desc": "A queue removes the oldest item first."
  },
  {
   "file": "pdfs/computer-science-binary-search.pdf",
   "title": "Computer Science: Binary search",
   "cat": "Computer Science",
   "desc": "It halves a sorted list at every step."
  },
  {
   "file": "pdfs/computer-science-binary-numbers.pdf",
   "title": "Computer Science: Binary numbers",
   "cat": "Computer Science",
   "desc": "Computers represent data with zeros and ones."
  },
  {
   "file": "pdfs/artificial-intelligence-overview.pdf",
   "title": "Artificial Intelligence: Overview",
   "cat": "Artificial Intelligence",
   "desc": "AI systems perform tasks that need judgement."
  },
  {
   "file": "pdfs/artificial-intelligence-machine-learning.pdf",
   "title": "Artificial Intelligence: Machine learning",
   "cat": "Artificial Intelligence",
   "desc": "Models learn patterns from examples."
  },
  {
   "file": "pdfs/artificial-intelligence-training-and-testing.pdf",
   "title": "Artificial Intelligence: Training and testing",
   "cat": "Artificial Intelligence",
   "desc": "Judge a model on data it has not seen."
  },
  {
   "file": "pdfs/artificial-intelligence-neural-networks.pdf",
   "title": "Artificial Intelligence: Neural networks",
   "cat": "Artificial Intelligence",
   "desc": "Layers of weighted units transform inputs."
  },
  {
   "file": "pdfs/artificial-intelligence-overfitting.pdf",
   "title": "Artificial Intelligence: Overfitting",
   "cat": "Artificial Intelligence",
   "desc": "A model memorises training data and fails on new data."
  },
  {
   "file": "pdfs/artificial-intelligence-ethics.pdf",
   "title": "Artificial Intelligence: Ethics",
   "cat": "Artificial Intelligence",
   "desc": "Check for bias and protect personal data."
  },
  {
   "file": "pdfs/cyber-security-passwords.pdf",
   "title": "Cyber Security: Passwords",
   "cat": "Cyber Security",
   "desc": "Use a long, unique password for each account."
  },
  {
   "file": "pdfs/cyber-security-2fa.pdf",
   "title": "Cyber Security: 2FA",
   "cat": "Cyber Security",
   "desc": "A second factor protects a stolen password."
  },
  {
   "file": "pdfs/cyber-security-phishing.pdf",
   "title": "Cyber Security: Phishing",
   "cat": "Cyber Security",
   "desc": "Check links and senders before you act."
  },
  {
   "file": "pdfs/cyber-security-updates.pdf",
   "title": "Cyber Security: Updates",
   "cat": "Cyber Security",
   "desc": "Updates fix known weaknesses."
  },
  {
   "file": "pdfs/cyber-security-encryption.pdf",
   "title": "Cyber Security: Encryption",
   "cat": "Cyber Security",
   "desc": "Encryption makes data unreadable without a key."
  },
  {
   "file": "pdfs/cyber-security-backups.pdf",
   "title": "Cyber Security: Backups",
   "cat": "Cyber Security",
   "desc": "Keep a copy that is separate from your computer."
  },
  {
   "file": "pdfs/networking-ip-addresses.pdf",
   "title": "Networking: IP addresses",
   "cat": "Networking",
   "desc": "An IP address identifies a device on a network."
  },
  {
   "file": "pdfs/networking-dns.pdf",
   "title": "Networking: DNS",
   "cat": "Networking",
   "desc": "DNS turns names into IP addresses."
  },
  {
   "file": "pdfs/networking-tcp-and-udp.pdf",
   "title": "Networking: TCP and UDP",
   "cat": "Networking",
   "desc": "TCP guarantees order, while UDP favours speed."
  },
  {
   "file": "pdfs/networking-routers.pdf",
   "title": "Networking: Routers",
   "cat": "Networking",
   "desc": "Routers forward data between networks."
  },
  {
   "file": "pdfs/networking-ports.pdf",
   "title": "Networking: Ports",
   "cat": "Networking",
   "desc": "Ports direct traffic to the right program."
  },
  {
   "file": "pdfs/networking-osi-model.pdf",
   "title": "Networking: OSI model",
   "cat": "Networking",
   "desc": "Seven layers describe network communication."
  }
 ],
 "pictures": [
  {
   "file": "pictures/photo-1.jpg",
   "title": "Huzaifa Khan",
   "cat": "Portraits",
   "desc": "HK Software photo gallery."
  },
  {
   "file": "pictures/photo-2.jpg",
   "title": "Huzaifa Khan close-up",
   "cat": "Portraits",
   "desc": "HK Software photo gallery."
  },
  {
   "file": "pictures/photo-3.jpg",
   "title": "Huzaifa Khan in the garden",
   "cat": "Portraits",
   "desc": "HK Software photo gallery."
  },
  {
   "file": "pictures/photo-4.jpg",
   "title": "With a friend",
   "cat": "School",
   "desc": "HK Software photo gallery."
  },
  {
   "file": "pictures/photo-5.jpg",
   "title": "Friends together",
   "cat": "School",
   "desc": "HK Software photo gallery."
  },
  {
   "file": "pictures/photo-6.jpg",
   "title": "Friends together, second shot",
   "cat": "School",
   "desc": "HK Software photo gallery."
  }
 ],
 "videos": [
  {
   "file": "videos/huzaifa-1.mp4",
   "title": "Huzaifa video 1",
   "cat": "My videos",
   "desc": "From HK Software.",
   "download": true
  },
  {
   "file": "videos/huzaifa-2.mp4",
   "title": "Huzaifa video 2",
   "cat": "My videos",
   "desc": "From HK Software.",
   "download": true
  },
  {
   "file": "videos/intro.mp4",
   "title": "Neon intro",
   "cat": "Animation",
   "desc": "Five-second animated background.",
   "download": true
  }
 ],
 "songs": [
  {
   "file": "songs/huzi.mp3",
   "title": "Huzi",
   "cat": "Audio",
   "desc": "From Huzaifa\u2019s playlist.",
   "download": false
  },
  {
   "file": "songs/huza.mp3",
   "title": "Huza",
   "cat": "Audio",
   "desc": "From Huzaifa\u2019s playlist.",
   "download": false
  },
  {
   "file": "songs/hu.mp3",
   "title": "Hu",
   "cat": "Audio",
   "desc": "From Huzaifa\u2019s playlist.",
   "download": false
  },
  {
   "file": "songs/hi.mp3",
   "title": "Hi",
   "cat": "Audio",
   "desc": "From Huzaifa\u2019s playlist.",
   "download": false
  },
  {
   "file": "songs/dj-car.mp3",
   "title": "Dj car",
   "cat": "Audio",
   "desc": "From Huzaifa\u2019s playlist.",
   "download": false
  },
  {
   "file": "songs/r-dj-car.mp3",
   "title": "R dj car",
   "cat": "Audio",
   "desc": "From Huzaifa\u2019s playlist.",
   "download": false
  }
 ],
 "projects": [
  {
   "title": "HK Software Portfolio",
   "desc": "My personal portfolio site.",
   "tech": "HTML, CSS, JavaScript",
   "img": "pictures/photo-1.jpg",
   "live": "https://imhuzaifakhan26-bee.github.io/HK-Software-Portfolio/",
   "src": "https://github.com/imhuzaifakhan26-bee/HK-Software-Portfolio"
  },
  {
   "title": "HK Software Website",
   "desc": "This multi-page site with libraries and a music player.",
   "tech": "HTML, CSS, JavaScript",
   "img": "pictures/photo-3.jpg",
   "live": "index.html",
   "src": "https://github.com/imhuzaifakhan26-bee"
  }
 ]
};
