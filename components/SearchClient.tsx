"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { sendMessage } from "@/app/actions/messages";

export type SearchPersonView = {
  id: string;
  userId: string;
  name: string;
  image: string | null;
  title: string | null;
  company: string | null;
  location: string | null;
  headline: string | null;
  linkedinUrl: string | null;
  skills: string[];
  interests: string[];
  accepting: boolean;
  recommendationScore: number;
  rule: {
    acceptedTypes: string[];
    requiredLinks: string[];
    requiredTopics: string[];
    blockedPhrases: string[];
    minWords: number;
  } | null;
};

export function SearchClient({ people }: { people: SearchPersonView[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [selected, setSelected] = useState<SearchPersonView | null>(null);
  const [messageState, sendMessageAction, isSending] = useActionState(sendMessage, {});

  useEffect(() => {
    if (messageState.success) {
      setSelected(null);
      window.location.href = "/messages";
    }
  }, [messageState.success]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return people.filter((person) => {
      const haystack = [
        person.name,
        person.title,
        person.company,
        person.location,
        person.headline,
        person.linkedinUrl,
        ...person.skills,
        ...person.interests,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesQuery = !q || haystack.includes(q);
      const matchesType = type === "all" || person.rule?.acceptedTypes.includes(type);
      return matchesQuery && matchesType;
    });
  }, [people, query, type]);

  return (
    <>
      <div className="searchbar">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, role, company, skill, location, LinkedIn URL" />
        <select value={type} onChange={(event) => setType(event.target.value)}>
          <option value="all">All pitch types</option>
          <option value="resume">Resume pitch</option>
          <option value="github">GitHub pitch</option>
          <option value="portfolio">Portfolio pitch</option>
          <option value="collaboration">Collaboration</option>
          <option value="freelance">Freelance</option>
        </select>
        <button className="ghost" type="button" onClick={() => { setQuery(""); setType("all"); }}>
          Clear
        </button>
      </div>

      {filtered.length ? (
        <div className="people">
          {filtered.map((person) => (
            <article className="card person" key={person.id}>
              <div className="person-head">
                <div className="person-title">
                  {person.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="avatar" src={person.image} alt="" />
                  ) : (
                    <div className="avatar">{person.name.slice(0, 2)}</div>
                  )}
                  <div>
                    <h3>{person.name}</h3>
                    <p className="muted">
                      {person.title || "Professional"} {person.company ? `at ${person.company}` : ""}
                    </p>
                  </div>
                </div>
                <span className={person.accepting ? "status" : "status closed"}>{person.accepting ? `${person.recommendationScore}% fit` : "Paused"}</span>
              </div>
              <p>{person.headline || "No headline yet."}</p>
              <ul className="pill-list">
                {[...person.interests, ...person.skills].slice(0, 5).map((item) => (
                  <li className="pill" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="btn-row">
                <button className="primary" type="button" disabled={!person.accepting} onClick={() => setSelected(person)}>
                  Message
                </button>
                {person.linkedinUrl ? (
                  <a className="secondary" href={person.linkedinUrl} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty">No matching real users yet. As people join and add LinkedIn/profile data, they will appear here.</div>
      )}

      {selected ? (
        <div className="modal-wrap">
          <section className="modal">
            <div className="modal-head">
              <div className="modal-profile">
                {selected.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="profile-photo large" src={selected.image} alt="" />
                ) : (
                  <div className="profile-photo large">{selected.name.slice(0, 2)}</div>
                )}
                <div>
                  <p className="eyebrow">Guarded composer</p>
                  <h2>{selected.name}</h2>
                  <p className="muted">
                    {selected.title || "Professional"} {selected.company ? `at ${selected.company}` : ""}
                  </p>
                  {selected.linkedinUrl ? (
                    <a className="linkedin-link" href={selected.linkedinUrl} target="_blank" rel="noreferrer">
                      View LinkedIn profile
                    </a>
                  ) : null}
                </div>
              </div>
              <button className="close" type="button" aria-label="Close" onClick={() => setSelected(null)}>
                x
              </button>
            </div>
            <div className="split">
              <form className="form" action={sendMessageAction}>
                <input type="hidden" name="recipientId" value={selected.userId} />
                <div className="field">
                  <label htmlFor="pitchType">Pitch type</label>
                  <select id="pitchType" name="pitchType" defaultValue={selected.rule?.acceptedTypes[0] ?? "resume"}>
                    {(selected.rule?.acceptedTypes.length ? selected.rule.acceptedTypes : ["resume", "github", "portfolio", "collaboration"]).map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="subject">Subject</label>
                  <input id="subject" name="subject" placeholder={`Relevant pitch for ${selected.company || selected.name}`} required />
                </div>
                <div className="field">
                  <label htmlFor="body">Message</label>
                  <textarea id="body" name="body" placeholder={`Hi ${selected.name.split(" ")[0]}, I saw your focus on...`} required />
                </div>
                <button className="primary" type="submit">
                  {isSending ? "Checking..." : "Run guardrails and send"}
                </button>
                {messageState.error ? <div className="notice danger-note">{messageState.error}</div> : null}
                {messageState.success ? <div className="notice">Message delivered. Opening your sent messages...</div> : null}
              </form>
              <aside className="card">
                <h2>Must pass</h2>
                <ul className="rule-list">
                  <li className="rule">Accepted types: {(selected.rule?.acceptedTypes ?? []).join(", ") || "Any"}</li>
                  <li className="rule">Minimum length: {selected.rule?.minWords ?? 60} words</li>
                  <li className="rule">Required links: {(selected.rule?.requiredLinks ?? []).join(", ") || "None"}</li>
                  <li className="rule">Topics: {(selected.rule?.requiredTopics.length ? selected.rule.requiredTopics : selected.interests).join(", ") || "Any relevant topic"}</li>
                  <li className="rule">Avoid: {(selected.rule?.blockedPhrases ?? []).join(", ") || "Spammy language"}</li>
                </ul>
              </aside>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
