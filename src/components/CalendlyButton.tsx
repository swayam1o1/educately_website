"use client";

import React from "react";

const CalendlyButton: React.FC = () => {
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL || "";

  if (!url) {
    return (
      <div className="contact-card disabled">
        <div className="contact-card-icon">📅</div>
        <h3>Schedule a Call</h3>
        <p className="contact-url">Calendly link not configured</p>
        <span className="contact-action-hint">Contact the founder to set link</span>
      </div>
    );
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="contact-card">
      <div className="contact-card-icon">📅</div>
      <h3>Schedule a Call</h3>
      <p className="contact-url">{url.replace(/^https?:\/\//, "")}</p>
      <span className="contact-action-hint">Book Meeting →</span>
    </a>
  );
};

export default CalendlyButton;
