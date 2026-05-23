import { AppShell } from "@/components/AppShell";
import { Topbar } from "@/components/Topbar";
import { saveProfile } from "@/app/actions/profile";
import { prisma } from "@/lib/prisma";
import { ensureProfile } from "@/lib/profile";
import { requireUser } from "@/lib/session";

function joinList(value: string[]) {
  return value.join(", ");
}

export default async function ProfilePage() {
  const user = await requireUser();
  const profile = await ensureProfile(user.id);
  const rule = await prisma.messageRule.findUnique({ where: { userId: user.id } });

  return (
    <AppShell>
      <Topbar
        eyebrow="Your proof"
        title="Portfolio and message rules"
        subtitle="This is saved to your account and restored every time you sign in."
      />
      <form className="card form" action={saveProfile}>
        <div className="grid">
          <div className="field span-4">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" defaultValue={profile.title ?? ""} placeholder="Full-stack developer" />
          </div>
          <div className="field span-4">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" defaultValue={profile.company ?? ""} placeholder="Independent" />
          </div>
          <div className="field span-4">
            <label htmlFor="location">Location</label>
            <input id="location" name="location" defaultValue={profile.location ?? ""} placeholder="Bengaluru, India" />
          </div>
          <div className="field span-12">
            <label htmlFor="headline">Headline</label>
            <textarea id="headline" name="headline" defaultValue={profile.headline ?? ""} />
          </div>
          <div className="field span-3">
            <label htmlFor="resumeUrl">Resume URL</label>
            <input id="resumeUrl" name="resumeUrl" defaultValue={profile.resumeUrl ?? ""} />
          </div>
          <div className="field span-3">
            <label htmlFor="githubUrl">GitHub URL</label>
            <input id="githubUrl" name="githubUrl" defaultValue={profile.githubUrl ?? ""} />
          </div>
          <div className="field span-3">
            <label htmlFor="portfolioUrl">Portfolio URL</label>
            <input id="portfolioUrl" name="portfolioUrl" defaultValue={profile.portfolioUrl ?? ""} />
          </div>
          <div className="field span-3">
            <label htmlFor="linkedinUrl">LinkedIn URL</label>
            <input id="linkedinUrl" name="linkedinUrl" defaultValue={profile.linkedinUrl ?? ""} />
          </div>
          <div className="field span-4">
            <label htmlFor="skills">Skills</label>
            <input id="skills" name="skills" defaultValue={joinList(profile.skills)} placeholder="backend, frontend, open source" />
          </div>
          <div className="field span-4">
            <label htmlFor="interests">Interested in receiving</label>
            <input id="interests" name="interests" defaultValue={joinList(profile.interests)} placeholder="backend, design systems, ai tools" />
          </div>
          <div className="field span-4">
            <label htmlFor="targetAudience">People you want to reach</label>
            <input id="targetAudience" name="targetAudience" defaultValue={joinList(profile.targetAudience)} placeholder="founders, recruiters, engineering managers" />
          </div>
          <div className="field span-3">
            <label htmlFor="acceptedTypes">Accepted pitch types</label>
            <input id="acceptedTypes" name="acceptedTypes" defaultValue={joinList(rule?.acceptedTypes ?? [])} placeholder="resume, github, portfolio" />
          </div>
          <div className="field span-3">
            <label htmlFor="requiredLinks">Required proof links</label>
            <input id="requiredLinks" name="requiredLinks" defaultValue={joinList(rule?.requiredLinks ?? [])} placeholder="github, portfolio" />
          </div>
          <div className="field span-3">
            <label htmlFor="requiredTopics">Required topics</label>
            <input id="requiredTopics" name="requiredTopics" defaultValue={joinList(rule?.requiredTopics ?? [])} placeholder="backend, platform" />
          </div>
          <div className="field span-3">
            <label htmlFor="minWords">Minimum words</label>
            <input id="minWords" name="minWords" type="number" min="30" max="250" defaultValue={rule?.minWords ?? 60} />
          </div>
          <div className="field span-12">
            <label htmlFor="blockedPhrases">Blocked phrases</label>
            <input id="blockedPhrases" name="blockedPhrases" defaultValue={joinList(rule?.blockedPhrases ?? [])} placeholder="mass mail, copy paste, please hire me" />
          </div>
          <label className="check-field span-12">
            <input name="accepting" type="checkbox" defaultChecked={profile.accepting} />
            Accept guarded messages from other users
          </label>
        </div>
        <button className="primary" type="submit">
          Save profile
        </button>
      </form>
    </AppShell>
  );
}
