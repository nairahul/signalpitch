export type GuardrailProfile = {
  githubUrl: string | null;
  portfolioUrl: string | null;
  resumeUrl: string | null;
  outreachCredits: number;
};

export type GuardrailRule = {
  acceptedTypes: string[];
  requiredLinks: string[];
  requiredTopics: string[];
  blockedPhrases: string[];
  minWords: number;
};

export type GuardrailRecipient = {
  name: string | null;
  company: string | null;
  accepting: boolean;
  interests: string[];
};

export function scorePitch({
  sender,
  recipient,
  rule,
  pitchType,
  subject,
  body,
}: {
  sender: GuardrailProfile;
  recipient: GuardrailRecipient;
  rule: GuardrailRule;
  pitchType: string;
  subject: string;
  body: string;
}) {
  const text = `${subject} ${body}`.toLowerCase();
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const requiredTopics = rule.requiredTopics.length ? rule.requiredTopics : recipient.interests;
  const firstName = recipient.name?.split(" ")[0]?.toLowerCase();
  const fullName = recipient.name?.toLowerCase();
  const company = recipient.company?.toLowerCase();
  const mentionsRecipient = Boolean(
    (firstName && text.includes(firstName)) ||
      (fullName && text.includes(fullName)) ||
      (company && text.includes(company)),
  );

  const checks = [
    { ok: recipient.accepting, text: "Recipient is accepting messages." },
    { ok: sender.outreachCredits > 0, text: "Sender has outreach credits." },
    { ok: rule.acceptedTypes.includes(pitchType), text: "Pitch type is accepted." },
    { ok: words >= rule.minWords, text: `Message has at least ${rule.minWords} words.` },
    { ok: !rule.requiredLinks.includes("github") || Boolean(sender.githubUrl), text: "Required GitHub proof is attached." },
    { ok: !rule.requiredLinks.includes("portfolio") || Boolean(sender.portfolioUrl), text: "Required portfolio proof is attached." },
    { ok: !rule.requiredLinks.includes("resume") || Boolean(sender.resumeUrl), text: "Required resume proof is attached." },
    { ok: !requiredTopics.length || requiredTopics.some((topic) => text.includes(topic.toLowerCase())), text: "Message matches a requested topic." },
    { ok: !rule.blockedPhrases.some((phrase) => text.includes(phrase.toLowerCase())), text: "Message avoids blocked phrases." },
    { ok: mentionsRecipient, text: "Mention the recipient's name or company so the pitch is clearly personalized." },
  ];

  const score = Math.round((checks.filter((check) => check.ok).length / checks.length) * 100);

  return {
    checks,
    score,
    passed: checks.every((check) => check.ok),
  };
}
