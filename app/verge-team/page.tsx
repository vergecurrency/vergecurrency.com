import { Code2, ExternalLink, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { External, PageHeading } from "@/components/ui";
import { asset, team } from "@/lib/data";
export const metadata: Metadata = {
  title: "The Verge Team",
  alternates: { canonical: "/verge-team/" },
};
type Member = {
  name: string;
  img: string;
  role: string;
  occupation?: string;
  github?: string;
  twitter?: string;
  location?: string;
};
export default function TeamPage() {
  return (
    <>
      <PageHeading
        eyebrow="PEOPLE. NOT A CORPORATION."
        title="Independent minds"
        accent="at work"
      >
        <p>
          Developers, advocates, creators and contributors.
          <br />
          Meet some of the people moving Verge forward.
        </p>
      </PageHeading>
      <div className="container team-page">
        {Object.entries(team).map(([key, section]) => (
          <section key={key} className="team-section">
            <h2>{section.title}</h2>
            <div className="team-grid">
              {(section.members as Member[]).map((member) => (
                <article className="team-card" key={member.name}>
                  <img
                    className="team-photo"
                    src={asset(member.img)}
                    alt={member.name}
                    loading="lazy"
                  />
                  <div>
                    <h3>{member.name}</h3>
                    <p className="team-role">{member.role}</p>
                    {member.occupation && <p>{member.occupation}</p>}
                    {member.location && (
                      <p className="team-location">
                        <MapPin size={13} />
                        {member.location}
                      </p>
                    )}
                    <div className="team-links">
                      {member.github && (
                        <External href={member.github}>
                          <Code2 size={15} />
                          GitHub
                        </External>
                      )}
                      {member.twitter && (
                        <External href={member.twitter.trim()}>
                          <ExternalLink size={14} />X / Twitter
                        </External>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
