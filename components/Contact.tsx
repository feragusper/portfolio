"use client";

import { ME } from "@/content/profile";
import { useLang, useUi } from "@/lib/client";
import Avatar from "./Avatar";
import Documents from "./Documents";
import Mate from "./Mate";

/** The end of the road: say hello and take a CV or a letter. A page of its own and the last scene of the story. */
export default function Contact({ page = false }: { page?: boolean }) {
  const lang = useLang();
  const { contact } = useUi();
  const Heading = page ? "h1" : "h2";
  return (
    <section id="contacto" data-section="contacto" className="contact" aria-labelledby="contacto-title">
      <div className="contact__floor" aria-hidden />
      <div className="contact__hello">
        <Heading id="contacto-title">{contact.title}</Heading>
        <p>{contact.line}</p>
        <a className="press" href={`mailto:${ME.email}`} data-umami-event="social-click" data-umami-event-network="email">{contact.write}</a>
        <p className="contact__links">
          <a href={`https://www.${ME.linkedin}`} target="_blank" rel="noopener noreferrer" data-umami-event="social-click" data-umami-event-network="linkedin">LinkedIn</a>
          <a href={`https://${ME.github}`} target="_blank" rel="noopener noreferrer" data-umami-event="social-click" data-umami-event-network="github">GitHub</a>
          <span>{ME.location[lang]}</span>
        </p>
      </div>
      <div className="contact__scene">
        <div className="contact__avatar" aria-hidden><Avatar age="experto" solo /></div>
        <Mate />
      </div>
      <div className="contact__docs">
        <p className="contact__label">{contact.docs}</p>
        <Documents />
      </div>
    </section>
  );
}
