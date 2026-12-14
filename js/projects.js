/*
 * Curated and verified project data for Vishal Singoju.
 * Serves as the primary source of truth and offline/API-failure fallback.
 */
(function (global) {
  "use strict";

  var FEATURED_PROJECTS = [
    {
      id: "finrag",
      repoName: "FinRAG",
      aliases: ["fin_rag", "finrag"],
      title: "Financial Statement Analyst",
      category: "AI · FinTech · RAG",
      domains: ["ai", "finance"],
      repoUrl: "https://github.com/VishalSingoju/FinRAG",
      liveUrl: "https://financeragbyvishal.streamlit.app/",
      summary:
        "RAG-based application for querying company annual report PDFs. Extracts document text, stores page-indexed embeddings in ChromaDB, and sends the top retrieved sections to Google Gemini for page-cited answers.",
      architectureNote:
        "PDF text is extracted with PyMuPDF, split via LangChain Text Splitters, embedded using sentence-transformers/all-MiniLM-L6-v2, and queried via top-5 similarity search in ChromaDB before prompting Gemini.",
      highlights: [
        "Page-number metadata preserved per chunk for source verification",
        "Containerized with Docker and deployed on Streamlit Community Cloud"
      ],
      technologies: [
        "Python",
        "Streamlit",
        "ChromaDB",
        "Sentence Transformers",
        "Google Gemini",
        "PyMuPDF",
        "Docker"
      ],
      fallbackLanguage: "Python",
      fallbackStars: 0,
      fallbackUpdated: "2026"
    },
    {
      id: "first-principles-skill",
      repoName: "first-principles-skill",
      aliases: ["first-principles-skill"],
      title: "First Principles Skill",
      category: "AI Tooling · Claude Code",
      domains: ["ai", "tooling"],
      repoUrl: "https://github.com/VishalSingoju/first-principles-skill",
      liveUrl: "",
      summary:
        "A lightweight Claude Code skill that deconstructs any algorithm, architecture, or engineering concept down to fundamental truths inside a terminal workflow.",
      architectureNote:
        "Structures technical exploration around four explicit lenses: What is it (primitives and taxonomy), Why is it the way it is (constraints and trade-offs), How to implement it, and When does it fail.",
      highlights: [
        "Packaged as a drop-in SKILL.md reference for Claude Code",
        "Designed to surface scale limits and over-engineering risks early"
      ],
      technologies: ["Claude Code", "Markdown", "First-Principles Framework"],
      fallbackLanguage: "Markdown",
      fallbackStars: 1,
      fallbackUpdated: "2026"
    },
    {
      id: "broke-or-not",
      repoName: "Broke_Or_Not",
      aliases: ["broke_or_not"],
      title: "Broke Or Not",
      category: "Personal Finance · Mobile",
      domains: ["finance"],
      repoUrl: "https://github.com/VishalSingoju/Broke_Or_Not",
      liveUrl: "",
      summary:
        "An offline-first personal expense and debt tracker built with Flutter and Hive. Manages multiple bank and cash accounts in INR without requiring internet connectivity.",
      architectureNote:
        "Stores accounts, transactions, and peer debts locally using Hive NoSQL adapters, with swipe-to-delete reversal that automatically reconciles account balances.",
      highlights: [
        "Multi-account balance tracking across cash and bank accounts",
        "Dedicated debt ledger ('they owe me' / 'I owe them') with INR formatting"
      ],
      technologies: ["Dart", "Flutter", "Hive", "Local Auth"],
      fallbackLanguage: "Dart",
      fallbackStars: 0,
      fallbackUpdated: "2026"
    },
    {
      id: "voice-conversion-system",
      repoName: "Voice-Conversion-System-with-Hand-Gesture-Recognition-and-Translation-",
      aliases: ["voice-conversion-system-with-hand-gesture-recognition-and-translation-"],
      title: "Voice Conversion System",
      category: "Computer Vision · Speech",
      domains: ["ai"],
      repoUrl:
        "https://github.com/VishalSingoju/Voice-Conversion-System-with-Hand-Gesture-Recognition-and-Translation-",
      liveUrl: "",
      summary:
        "Real-time hand gesture recognition and voice synthesis tool (SignSpeak). Tracks webcam hand landmarks using MediaPipe and OpenCV, converting recognized gestures into spoken audio.",
      architectureNote:
        "SignToVoice.py extracts 21-point MediaPipe hand landmarks from live OpenCV webcam frames, evaluates geometric finger-tip rules for gestures, and triggers pyttsx3 text-to-speech output.",
      highlights: [
        "Real-time landmark detection and overlay via MediaPipe and OpenCV",
        "Offline speech synthesis for mapped gestures using pyttsx3"
      ],
      technologies: ["Python", "MediaPipe", "OpenCV", "pyttsx3"],
      fallbackLanguage: "Python",
      fallbackStars: 0,
      fallbackUpdated: "2024"
    }
  ];

  global.PortfolioProjects = {
    list: FEATURED_PROJECTS
  };
})(window);
