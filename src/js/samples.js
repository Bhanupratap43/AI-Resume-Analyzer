/**
 * Pre-configured Sample Resumes and Target Job Descriptions
 * Tailored for Computer Science & Engineering (CSE) Freshers
 */

export const SAMPLE_PROFILES = [
  {
    id: "fresher-fullstack",
    title: "CSE Fresher • Full-Stack (React & Node.js)",
    badge: "Full-Stack Dev",
    targetRole: "Junior Full-Stack Engineer",
    resumeText: `ALEX CHEN
San Francisco, CA • alex.chen@example.com • (555) 234-5678 • github.com/alexchen-dev • linkedin.com/in/alexchen

EDUCATION
Bachelor of Science in Computer Science & Engineering
State University of California • GPA: 3.82 / 4.0 • Graduated: May 2024
Relevant Coursework: Data Structures & Algorithms, Database Systems, Web Application Development, Distributed Systems, Software Engineering Principles.

TECHNICAL SKILLS
• Programming Languages: JavaScript (ES6+), TypeScript, Python, HTML5, CSS3, SQL
• Frontend: React.js, Next.js, Redux Toolkit, Tailwind CSS, Vite
• Backend & APIs: Node.js, Express.js, RESTful APIs, JWT Authentication
• Databases & Cloud: PostgreSQL, MongoDB, Prisma ORM, Firebase, Git/GitHub, Docker (Basics), AWS S3 (Basics)

PROJECTS
DevBoard – Real-Time Developer Collaboration Platform | React, Node.js, Socket.io, MongoDB
• Built a full-stack team management application featuring real-time task boards and markdown document editing.
• Implemented WebSocket channels with Socket.io handling 100+ concurrent state broadcasts with sub-50ms latency.
• Engineered secure authentication using JWT, bcrypt password hashing, and role-based access control (RBAC).
• Configured automated CI/CD GitHub Actions workflow with unit tests achieving 85% code coverage.

AlgoVisualizer – Interactive Algorithm Learning Tool | React, TypeScript, HTML5 Canvas, Tailwind CSS
• Developed an interactive visualization tool for graph traversal (Dijkstra, A*, BFS/DFS) and sorting algorithms.
• Designed smooth step-by-step rendering at 60 FPS using requestAnimationFrame and custom visual queues.
• Deployed to Vercel with over 1,500 monthly active student visits.

Campus Mart – Student Marketplace API & App | Node.js, Express, PostgreSQL, Prisma, AWS S3
• Architected a RESTful backend handling user listings, secure image uploads to AWS S3 presigned URLs, and search filtering.
• Optimized relational queries in PostgreSQL with indexing, reducing average response time from 350ms to 45ms.

EXPERIENCE & LEADERSHIP
Software Engineering Intern | TechFlow Solutions (Summer 2023)
• Collaborated in an Agile Scrum team of 6 engineers to refactor legacy client dashboards into modern React components.
• Reduced client bundle payload by 28% through code-splitting and lazy-loading heavy analytical charts.
• Wrote 30+ integration test suites using Jest and React Testing Library.

Vice President | Association for Computing Machinery (ACM Student Chapter) (2023 – 2024)
• Organized 8 technical workshops covering Git workflows, React foundations, and technical interview preparation for 200+ students.`,
    jobDescription: `Job Title: Junior Full-Stack Developer
Company: NovaTech Cloud Systems
Location: Hybrid / San Francisco, CA

About the Role:
We are looking for an ambitious Junior Full-Stack Developer to join our core product engineering team. You will build user-facing web applications, contribute to microservices, and collaborate closely with senior engineers and product designers.

Key Responsibilities:
• Build responsive, high-performance web applications using React, TypeScript, and modern CSS.
• Design, implement, and maintain RESTful backend APIs using Node.js and Express.
• Work with relational and NoSQL databases (PostgreSQL, MongoDB) for data modeling and query optimization.
• Write clean, maintainable, and thoroughly tested code (unit & integration tests).
• Participate in code reviews, sprint planning, and Agile development ceremonies.

Requirements & Qualifications:
• Bachelor's degree in Computer Science, Software Engineering, or equivalent practical experience.
• Strong foundation in JavaScript (ES6+), TypeScript, React.js, and Node.js.
• Experience with relational databases (PostgreSQL or MySQL) and query optimization.
• Familiarity with Git version control, REST APIs, and modern front-end tooling.
• Knowledge of containerization (Docker) and cloud services (AWS or GCP) is a plus.
• Strong problem-solving skills, curiosity, and effective written/verbal communication.`,
  },
  {
    id: "fresher-backend-java",
    title: "CSE Fresher • Backend (Java & Spring Boot)",
    badge: "Backend Engineer",
    targetRole: "Associate Backend Software Engineer",
    resumeText: `PRIYA SHARMA
Austin, TX • priya.sharma@example.com • (555) 987-6543 • github.com/priyasharma-code • linkedin.com/in/priyasharma

EDUCATION
B.Tech in Computer Science and Engineering
National Institute of Technology • CGPA: 8.9 / 10.0 • Graduated: June 2024
Relevant Coursework: Object-Oriented Design, Operating Systems, Database Management Systems, Computer Networks, Cloud Computing.

TECHNICAL SKILLS
• Languages: Java 17, Python, C++, SQL (PostgreSQL, MySQL), Bash
• Backend Frameworks: Spring Boot, Spring Data JPA, Spring Security, Hibernate, JUnit 5, Mockito
• Architecture & Systems: Microservices, RESTful API Design, Redis Caching, RabbitMQ Message Queuing
• Tools & Platforms: Git, Maven, Gradle, Docker, Linux, Postman, Swagger/OpenAPI

PROJECTS
FinLedger – Distributed Transaction Ledger Microservice | Java, Spring Boot, PostgreSQL, Redis, Docker
• Designed a microservices-based banking transaction ledger capable of processing idempotent transfers.
• Implemented distributed locking using Redis Redisson to eliminate race conditions under high concurrent transactions.
• Built comprehensive OpenAPI 3.0 API documentation with automated swagger-ui generation.
• Containerized the application using multi-stage Docker builds, reducing container image size by 40%.

TaskFlow – Scalable Notification Service | Spring Boot, RabbitMQ, PostgreSQL, JavaMailSender
• Created an asynchronous notification engine consuming message queues to dispatch email/SMS alerts with retry dead-letter queues.
• Wrote unit and integration test suites using JUnit 5 and Testcontainers achieving 88% branch coverage.

EXPERIENCE
Backend Developer Intern | Apex Core Banking Labs (Jan 2024 – May 2024)
• Developed 12+ REST endpoints in Java Spring Boot for customer profile verification.
• Optimized slow SQL joins in PostgreSQL database by creating composite indices, improving query throughput by 3.2x.`,
    jobDescription: `Job Title: Associate Backend Software Engineer
Company: CloudScale Infrastructure
Location: Austin, TX (Remote)

Role Overview:
CloudScale is seeking a talented Associate Backend Engineer to develop resilient server-side microservices. You will work with Java, Spring Boot, message brokers, and relational databases to support our global enterprise customer base.

Responsibilities:
• Design, code, and test Java/Spring Boot microservices following domain-driven design principles.
• Implement robust caching layers using Redis and asynchronous messaging using RabbitMQ or Kafka.
• Optimize SQL queries, database indexing, and data access layers with Spring Data JPA/Hibernate.
• Maintain automated CI/CD pipelines, Docker containers, and test suites (JUnit/Mockito).
• Collaborate in Agile scrums to deliver scalable, secure API services.

Qualifications:
• BS or MS in Computer Science, Computer Engineering, or related technical discipline.
• Proficiency in Core Java (Java 11/17) and Object-Oriented Programming (OOP) concepts.
• Experience building RESTful APIs with Spring Boot and Spring Data JPA.
• Hands-on understanding of SQL databases (PostgreSQL or MySQL).
• Familiarity with Docker, Git, and Linux terminal environments.
• Basic understanding of message brokers (Kafka or RabbitMQ) and caching concepts is preferred.`,
  },
  {
    id: "fresher-ai-data",
    title: "CSE Fresher • AI & Python Data Engineer",
    badge: "AI / Data Engineer",
    targetRole: "Junior AI / Data Engineer",
    resumeText: `JORDAN LEE
Seattle, WA • jordan.lee@example.com • (555) 345-6789 • github.com/jordanlee-ai • linkedin.com/in/jordanlee-ai

EDUCATION
Bachelor of Science in Computer Science (Concentration in Artificial Intelligence)
University of Washington • GPA: 3.78 / 4.0 • Graduated: March 2024

TECHNICAL SKILLS
• Programming: Python, SQL, C++, R, JavaScript
• AI & Machine Learning: PyTorch, Scikit-Learn, Pandas, NumPy, Hugging Face Transformers, LangChain, OpenCV
• Data Engineering & APIs: FastAPI, Flask, PostgreSQL, Pinecone Vector DB, Apache Spark (Basics), Docker
• Cloud & Dev: AWS EC2/S3, Git, Linux, Jupyter, Weights & Biases

PROJECTS
DocuQuery – Semantic Document Search & RAG System | Python, FastAPI, LangChain, Pinecone, PyTorch
• Built a Retrieval-Augmented Generation (RAG) system converting 5,000+ technical PDF documents into dense vector embeddings.
• Integrated Pinecone vector database with cosine similarity search, reducing query retrieval latency to <120ms.
• Created a lightweight FastAPI service with async endpoint streaming for token-by-token responses.

VisionInspect – Edge Object Detection System | Python, PyTorch, OpenCV, YOLOv8, Docker
• Trained custom YOLOv8 object detection model on 10,000+ annotated industrial images to classify manufacturing defects.
• Achieved 92.4% mean Average Precision (mAP@0.5) and optimized inference speed for edge deployment using ONNX runtime.

EXPERIENCE
Undergraduate Research Assistant | UW Machine Learning Laboratory (2023 – 2024)
• Benchmarked transformer architectures for multimodal cross-attention retrieval tasks.
• Co-authored research presentation on zero-shot generalization in document intelligence.`,
    jobDescription: `Job Title: Junior AI / Data Engineer
Company: OmniAI Solutions
Location: Seattle, WA / Hybrid

Role Summary:
OmniAI Solutions is hiring a Junior AI / Data Engineer to build intelligent pipelines, deploy machine learning models, and develop production-grade API endpoints.

Responsibilities:
• Develop and maintain Python-based data ingestion and preprocessing pipelines.
• Implement machine learning and NLP solutions using PyTorch, Scikit-Learn, and LLM orchestration frameworks (LangChain/LlamaIndex).
• Build and expose low-latency REST APIs using FastAPI or Flask.
• Work with vector databases (Pinecone, Chroma) and relational databases for hybrid search systems.
• Package models and applications inside Docker containers for cloud deployment.

Requirements:
• Bachelor's degree in Computer Science, Data Science, AI, or related technical field.
• Strong programming skills in Python with solid knowledge of OOP and algorithmic complexity.
• Practical project experience with PyTorch/TensorFlow, Pandas, NumPy, and Scikit-Learn.
• Experience developing REST APIs with FastAPI or Flask.
• Familiarity with Git, Linux environments, and Docker containerization.
• Knowledge of LLMs, vector search, and embedding models is a strong plus.`,
  },
];

export const PRESET_JOB_ROLES = [
  {
    label: "Junior Full-Stack (React/Node)",
    role: "Junior Full-Stack Engineer",
    text: `Job Title: Junior Full-Stack Developer
Key Responsibilities:
• Develop responsive web applications using React, TypeScript, and Tailwind CSS.
• Build RESTful backend services using Node.js and Express.
• Design and query PostgreSQL and MongoDB databases.
• Write automated unit tests using Jest and maintain Git repositories.
Requirements:
• BS in Computer Science or equivalent.
• Solid fundamentals in JavaScript/TypeScript, HTML5, CSS3.
• Hands-on project experience with React, Node.js, and relational databases.`,
  },
  {
    label: "Associate Backend (Java/Spring)",
    role: "Associate Backend Engineer",
    text: `Job Title: Associate Backend Software Engineer
Key Responsibilities:
• Build resilient server-side microservices using Java 17 and Spring Boot.
• Write optimized SQL queries and integrate with PostgreSQL via Spring Data JPA.
• Implement caching with Redis and message queuing with RabbitMQ or Kafka.
• Maintain Docker containers and CI/CD pipelines.
Requirements:
• BS in Computer Science or Software Engineering.
• Strong foundation in Core Java, OOP, and data structures.
• Experience with Spring Boot, REST APIs, and SQL.`,
  },
  {
    label: "Junior AI & Python Developer",
    role: "Junior AI Engineer",
    text: `Job Title: Junior AI / Python Engineer
Key Responsibilities:
• Build data processing pipelines and train ML models using PyTorch and Scikit-Learn.
• Implement RAG systems with vector databases (Pinecone) and LLM APIs.
• Expose model endpoints via high-performance FastAPI backends.
Requirements:
• BS in Computer Science, AI, or Data Science.
• Strong Python programming, Pandas, NumPy, PyTorch.
• Experience with REST APIs, Docker, and Git.`,
  },
  {
    label: "Frontend Engineer (React/TS)",
    role: "Junior Frontend Engineer",
    text: `Job Title: Junior Frontend Engineer
Key Responsibilities:
• Build pixel-perfect, accessible user interfaces using React, TypeScript, and modern CSS.
• Optimize client-side rendering performance, state management, and web vitals.
• Collaborate with backend engineers to integrate REST and GraphQL endpoints.
Requirements:
• BS in Computer Science or equivalent portfolio proof.
• Deep understanding of JavaScript, TypeScript, React component lifecycle, and CSS Grid/Flexbox.
• Familiarity with modern build tools like Vite/Webpack and Git.`,
  },
];
