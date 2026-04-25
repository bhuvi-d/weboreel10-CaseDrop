export type Question = {
  id: string;
  phase: string;
  text: string;
  options: {
    text: string;
    score: number;
    feedback: string;
    outcomeType: 'aggressive' | 'methodical' | 'strategic' | 'risky' | 'empathetic';
  }[];
};

export type CaseData = {
  client: {
    name: string;
    title: string;
    company: string;
    charges: string[];
    arrestDate: string;
    reputation: string;
    statement: string;
    profile: string;
  };
  witnesses: {
    name: string;
    role: string;
    statement: string;
    riskLevel: 'low' | 'medium' | 'high';
  }[];
  mediaPressure: {
    source: string;
    headline: string;
    sentiment: 'hostile' | 'neutral' | 'curious';
  }[];
  dossier: {
    timeline: { date: string; event: string; impact: 'negative' | 'neutral' | 'critical' }[];
    prosecutionClaims: string[];
    evidence: {
      id: string;
      type: 'document' | 'image' | 'video' | 'audio';
      title: string;
      description: string;
      metadata?: string;
    }[];
  };
  questions: Question[];
};

export const CASE_DROP_DATA: CaseData = {
  client: {
    name: "Rylan Voss",
    title: "Founder & Former CEO",
    company: "Vortex Logistics Solutions",
    charges: [
      "Securities Fraud (Insider Trading)",
      "Tampering with Federal Evidence",
      "Conspiracy to Commit Wire Fraud"
    ],
    arrestDate: "October 14, 2025",
    reputation: "Silicon Valley's golden boy turned pariah. A visionary with a 'god complex'.",
    statement: "The board didn't just fire me; they tried to erase me. I sold those shares to keep the company solvent, not to save myself.",
    profile: "Age: 34. Education: Stanford dropout. Net Worth: $1.2B (Pre-arrest). Legal Status: High-profile flight risk."
  },
  witnesses: [
    {
      name: "Elena Thorne",
      role: "VP of Engineering",
      statement: "Rylan knew the Aether engine was leaking coolant. He told me to 'optimize the reporting' so the board wouldn't panic.",
      riskLevel: 'high'
    },
    {
      name: "Marcus Vane",
      role: "Head of IT",
      statement: "The server wipe happened from a remote IP at 2 AM. Rylan is the only one with that level of encryption access.",
      riskLevel: 'medium'
    }
  ],
  mediaPressure: [
    {
      source: "The Wall Street Journal",
      headline: "Vortex CEO Liquidated $140M Days Before Engine Failure",
      sentiment: 'hostile'
    },
    {
      source: "TechCrunch",
      headline: "Whistleblower Claims Vortex Knew About Safety Issues for Months",
      sentiment: 'hostile'
    },
    {
      source: "Legal Eagle News",
      headline: "Voss Defense Strategy: A Desperate Gambit or a Calculated Play?",
      sentiment: 'curious'
    }
  ],
  dossier: {
    timeline: [
      { date: "Sept 12", event: "Vortex shares hit all-time high ahead of 'Aether' engine launch.", impact: 'neutral' },
      { date: "Sept 15", event: "Voss sells 40% of his personal equity (approx. $140M).", impact: 'critical' },
      { date: "Sept 18", event: "Aether engine fails safety trials. Vortex shares plummet 65%.", impact: 'critical' },
      { date: "Oct 02", event: "Whistleblower leaks internal Slack logs suggesting Voss knew about the failure.", impact: 'negative' },
      { date: "Oct 14", event: "FBI raids Vortex HQ. Voss arrested at his residence.", impact: 'negative' }
    ],
    prosecutionClaims: [
      "The defendant knowingly liquidated assets based on non-public safety failure reports.",
      "Internal server logs were deleted 4 hours after the safety failure via high-level admin access.",
      "A primary witness (Elena Thorne) claims Voss explicitly ordered the cover-up."
    ],
    evidence: [
      {
        id: "ex-a",
        type: 'document',
        title: "Exhibit A: The Liquidated Trade",
        description: "Official trade confirmation showing the massive sell-off just 72 hours before the public crash.",
        metadata: "Authenticated by FINRA. Timestamp: 09:14 AM."
      },
      {
        id: "ex-b",
        type: 'image',
        title: "Exhibit B: The Deleted Server Logs",
        description: "A digital forensic snapshot showing a 'Zero-Fill' wipe command executed at 2:14 AM.",
        metadata: "Source IP matched to Voss's home office VPN."
      },
      {
        id: "ex-c",
        type: 'document',
        title: "Exhibit C: The 'Red-Folder' Memo",
        description: "An unsealed memo found in Voss's private safe detailing 'Exit Strategy if Safety Fails'.",
        metadata: "Handwritten initials 'RV' confirmed by handwriting expert."
      }
    ]
  },
  questions: [
    {
      id: "q1",
      phase: "Opening Gambits",
      text: "The Prosecution's opening hinges on the 'Red-Folder' memo. How do you challenge its validity?",
      options: [
        {
          text: "Challenge the Chain of Custody during the FBI raid.",
          score: 15,
          feedback: "A classic procedural challenge. The jury likes your focus on law and order.",
          outcomeType: 'methodical'
        },
        {
          text: "Claim the memo was a 'Scenario Planning' exercise, not an exit plan.",
          score: 10,
          feedback: "Reasonable doubt established. It makes the intent look less criminal.",
          outcomeType: 'strategic'
        },
        {
          text: "Attack the witness who tipped off the FBI about the safe.",
          score: -5,
          feedback: "The judge finds this overly aggressive. Jury feels you're dodging the content.",
          outcomeType: 'aggressive'
        }
      ]
    },
    {
      id: "q2",
      phase: "Digital Forensics",
      text: "Forensics matched the server wipe IP to Voss's home. He claims his VPN was compromised. Do you push this theory?",
      options: [
        {
          text: "Wait for cross-examination to trap the IT guy in a lie about security.",
          score: 20,
          feedback: "Brilliant. You caught the prosecution off guard. Jury confidence surges.",
          outcomeType: 'strategic'
        },
        {
          text: "Present routine maintenance logs from the previous year as cover.",
          score: 5,
          feedback: "Solid, but dry. The jury follows the logic but isn't 'wowed'.",
          outcomeType: 'methodical'
        },
        {
          text: "Claim Voss is 'tech-illiterate' and couldn't have done it.",
          score: -10,
          feedback: "Weak. The CEO of a logistics tech firm being tech-illiterate is laughable.",
          outcomeType: 'risky'
        }
      ]
    },
    {
      id: "q3",
      phase: "The Whistleblower",
      text: "Elena Thorne takes the stand. She claims she has a recording of Voss. What's your immediate reaction?",
      options: [
        {
          text: "Request an immediate 'In-Camera' review by the judge only.",
          score: 15,
          feedback: "Professional and protective. Shows you know the rules of evidence.",
          outcomeType: 'methodical'
        },
        {
          text: "Counter-claim that Thorne was disgruntled after being passed for promotion.",
          score: 5,
          feedback: "Effective character assassination, though a bit cliché for the jury.",
          outcomeType: 'strategic'
        },
        {
          text: "Object loudly and demand it be struck from the record immediately.",
          score: -15,
          feedback: "Desperate. It looks like you have something to hide.",
          outcomeType: 'aggressive'
        }
      ]
    },
    {
      id: "q4",
      phase: "Closing Arguments",
      text: "Voss admits privately he knew about the failure. He's panicking. How do you pivot your final closing?",
      options: [
        {
          text: "Pivot the blame to the Board of Directors for forcing Voss's hand.",
          score: 20,
          feedback: "The jury loves a David vs Goliath narrative. It shifts the 'greed' focus.",
          outcomeType: 'strategic'
        },
        {
          text: "Focus purely on the lack of direct physical evidence of a 'smoking gun'.",
          score: 10,
          feedback: "Safe. It's the 'Technicality' win. Boring but effective.",
          outcomeType: 'methodical'
        },
        {
          text: "Appeal to the jury's emotions regarding Voss's family and legacy.",
          score: -20,
          feedback: "Too late for tears. The jury sees it as a sign of a weak case.",
          outcomeType: 'empathetic'
        }
      ]
    }
  ]
};
