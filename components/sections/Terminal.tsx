"use client";

import { useEffect, useRef, useState } from "react";
import PixelDialog from "@/components/ui/PixelDialog";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_FILENAME,
  RESUME_URL,
} from "@/lib/siteConfig";
import type { SceneProject, SceneSkills } from "./DeskScene";

type Line = string | { text: string; href: string; download?: string };
type Entry = { command: string; lines: Line[] };

const SHORTCUTS = ["projects", "skills", "resume", "contact", "help"];
const WELCOME: Entry = {
  command: "",
  lines: ["Welcome! Type a command, or tap one below."],
};

type Props = {
  projects: SceneProject[];
  skills: SceneSkills[];
  onClose: () => void;
};

const Terminal = ({ projects, skills, onClose }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<Entry[]>([WELCOME]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [entries]);

  const answer = (command: string): Line[] => {
    const [name, ...rest] = command.split(/\s+/);
    switch (name) {
      case "hire":
      case "sudo":
        return [
          "Permission granted. Let's build something together!",
          { text: `Email ${CONTACT_EMAIL}`, href: `mailto:${CONTACT_EMAIL}` },
        ];
      case "help":
        return [
          "projects   what I have built",
          "open NAME  more on one project, like: open bughive",
          "skills     what I work with",
          "education  where I studied",
          "resume     download my resume",
          "contact    how to reach me",
          "hire       start something together",
          "clear      clean the screen",
        ];
      case "projects":
      case "ls":
        return projects.flatMap((project): Line[] => [
          { text: project.name, href: `#project-${project.id}` },
          `  ${project.description}`,
        ]);
      case "open": {
        const wanted = rest.join("").replace(/[^a-z]/g, "");
        const project = projects.find((p) => wanted && p.id.replace("-", "").startsWith(wanted));
        if (!project) return [`Try: ${projects.map((p) => `open ${p.id}`).join(", ")}`];
        return [
          project.description,
          `Built with ${project.technologies.join(", ")}`,
          ...(project.liveLink ? [{ text: "Live demo", href: project.liveLink }] : []),
          ...(project.githubLink ? [{ text: "Source code", href: project.githubLink }] : []),
        ];
      }
      case "skills":
        return skills.map(({ title, names }) => `${title}: ${names.join(", ")}`);
      case "education":
        return ["B.Tech in Information Technology, 2022 - 2026", "Charusat University"];
      case "resume":
        return [{ text: "Download my resume", href: RESUME_URL, download: RESUME_FILENAME }];
      case "contact":
        return [
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          { text: "GitHub", href: GITHUB_URL },
          { text: "LinkedIn", href: LINKEDIN_URL },
        ];
      default:
        return [`I don't know "${command}". Type help to see what I do.`];
    }
  };

  const run = (input: string) => {
    const command = input.trim().toLowerCase();
    setValue("");
    if (!command) return;
    if (command === "clear") setEntries([]);
    else setEntries((all) => [...all, { command, lines: answer(command) }]);
  };

  return (
    <PixelDialog
      title="Terminal"
      onClose={onClose}
      initialFocus={inputRef}
      className="terminal-dialog"
    >
      {/* tabIndex lets the keyboard scroll it. */}
      <div className="terminal-log" ref={logRef} role="log" aria-label="Output" tabIndex={0}>
        {entries.map((entry, i) => (
          <div key={i} className="terminal-entry">
            {entry.command && <p className="terminal-command">&gt; {entry.command}</p>}
            {entry.lines.map((line, j) =>
              typeof line === "string" ? (
                <p key={j}>{line}</p>
              ) : (
                <p key={j}>
                  <a
                    href={line.href}
                    download={line.download}
                    {...(line.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    // Links to this page need the dialog out of the way.
                    onClick={line.href.startsWith("#") ? onClose : undefined}
                  >
                    {line.text}
                  </a>
                </p>
              )
            )}
          </div>
        ))}
      </div>
      <form
        className="terminal-form"
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
      >
        <span aria-hidden="true">&gt;</span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Command"
          placeholder="help"
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </form>
      <div className="terminal-shortcuts">
        {SHORTCUTS.map((command) => (
          <button key={command} type="button" onClick={() => run(command)}>
            {command}
          </button>
        ))}
      </div>
    </PixelDialog>
  );
};

export default Terminal;
