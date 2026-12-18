/*
 * Free technical books and field manuals hosted in the repository.
 * Add new entries here and drop the PDF into ./assets/books/ to publish.
 */
(function (global) {
  "use strict";

  var BOOKS_CATALOG = [
    {
      id: "software-engineers-field-manual",
      title: "The Software Engineer's Field Manual",
      subtitle: "From Fundamentals to Production-Ready Engineering",
      category: "Software Engineering · Free PDF",
      edition: "First Edition · Dec 2026",
      pages: "1,512 pages",
      fileSize: "52.3 MB",
      format: "PDF",
      fileUrl: "./assets/books/The_Software_Engineers_Field_Manual.pdf",
      downloadName: "The_Software_Engineers_Field_Manual.pdf",
      summary:
        "A comprehensive engineering handbook covering core computer science, SQL and PostgreSQL internals, Linux operations, REST and FastAPI backends, computer networking, distributed system design, and microservices—paired with 8 progressive real-world projects and a 7-phase study roadmap.",
      specs: [
        { label: "Format", value: "PDF (Bookmarks & Clickable TOC)" },
        { label: "Length", value: "1,512 pages" },
        { label: "File Size", value: "52.3 MB · Free Download" },
        { label: "Scope", value: "5 Parts · 7 Chapters · 8 Projects" }
      ],
      topics: [
        "Python 3.12+",
        "PostgreSQL 16/17",
        "Linux / Bash",
        "FastAPI",
        "Networking",
        "System Design",
        "Microservices",
        "Docker"
      ],
      parts: [
        "Part I (Chapters 1–7): Data Structures & Algorithms, SQL & Relational Databases, Linux CLI, APIs & Backend Engineering, Computer Networks, System Design, and Microservices Architecture (structured in A–M topic format).",
        "Part II (Projects 1–8): Task Management REST API, Auth & Authorization Service, PostgreSQL E-commerce Backend, URL Shortener with Caching, Background Job Processor, Real-Time Notification Service, Scalable File Storage, and Microservices E-commerce Architecture.",
        "Part III: Career Readiness, Practical Engineering Skills, and a 6-Round Mock Interview Loop.",
        "Part IV: 7-Phase Learning Roadmap and structured self-study schedules.",
        "Part V: Final Revision Handbook, Technical Glossary, and Authoritative References."
      ]
    }
  ];

  global.PortfolioBooks = {
    list: BOOKS_CATALOG
  };
})(window);
