"use client";

import React from "react";
import Link from "next/link";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { internalTools, InternalToolIcon } from "@/config/internalTools";
import { useLanguage } from "@/components/LanguageProvider";
import {
  InstaPostIcon,
  AttendanceListIcon,
  SlideDesignIcon,
  MultiFlasherIcon,
} from "@/components/InternalToolIcons";

const icons: Record<InternalToolIcon, React.FC<{ className?: string }>> = {
  "insta-post": InstaPostIcon,
  "attendance-list": AttendanceListIcon,
  "slide-design": SlideDesignIcon,
  "multi-flasher": MultiFlasherIcon,
};

const text = {
  de: {
    back: "Zurück",
    title: "Interne Links",
    description:
      "Diese Links führen zu Tools, die intern von der Google Developer Group genutzt werden.",
    source: "Quellcode",
    webApp: "Web-App",
  },
  en: {
    back: "Back",
    title: "Internal Links",
    description:
      "These links lead to tools used internally by the Google Developer Group.",
    source: "Source code",
    webApp: "Web app",
  },
};

export default function InternalLinks() {
  const { language } = useLanguage();
  const t = text[language];

  return (
    <main className="container">
      <Link href="/" className="back-link">
        <FaArrowLeft /> {t.back}
      </Link>

      <header className="header internal-header">
        <h1 className="header-title">{t.title}</h1>
        <p className="internal-description">{t.description}</p>
      </header>

      <section className="links-container">
        {internalTools.map((tool) => {
          const Icon = icons[tool.icon];
          return (
            <div key={tool.id} className="tool-card">
              <Icon className="tool-icon" />
              <div className="tool-body">
                <span className="tool-name">{tool.name}</span>
                <span className="tool-description">{tool.description[language]}</span>
                <div className="tool-actions">
                  {tool.webAppUrl && (
                    <a href={tool.webAppUrl} className="tool-button primary" target="_blank" rel="noopener noreferrer">
                      <FaExternalLinkAlt /> {t.webApp}
                    </a>
                  )}
                  <a href={tool.sourceUrl} className="tool-button" target="_blank" rel="noopener noreferrer">
                    <FaGithub /> {t.source}
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
