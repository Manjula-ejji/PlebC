export function generateBotReply(messageText, { visitor = null, lastTopic = null } = {}) {
  const raw = (messageText || '').trim();
  const q = raw.toLowerCase();
  const name = visitor?.name ? ` ${visitor.name}` : '';
  const nameComma = visitor?.name ? `${visitor.name}, ` : '';

  // 1. Goodbyes (no email notification)
  if (/^(ok\s*)?(bye|goodbye|good\s*bye|see\s*you|cya|take\s*care|good\s*night|exit|quit)\b/.test(q) || /\b(bye|goodbye|see\s*you\s*later)\b/.test(q)) {
    return {
      reply: 'Thank you for visiting PlebC! Have a great day.',
      topic: lastTopic,
      shouldNotify: false,
    };
  }

  // 2. Casual greetings (no email notification unless paired with a question)
  if (/^(hi|hello|hey|hlo|hola|namaste|good\s*(morning|afternoon|evening))[\s!?.]*$/.test(q)) {
    return {
      reply: `Hello${name}! Welcome to PlebC Innovations. How can I help you?`,
      topic: lastTopic,
      shouldNotify: false,
    };
  }

  // 3. Casual acknowledgements / thanks (no email notification)
  if (/^(thanks|thank\s*you|thx|ok|okay|alright|got\s*it|great|nice|cool|awesome|fine)[\s!?.]*$/.test(q)) {
    return {
      reply: `You're welcome${name}! Let me know if you have any questions about TORUS or PlebC Innovations.`,
      topic: lastTopic,
      shouldNotify: false,
    };
  }

  // 4. Demo / Pricing / Pilot / Sales enquiry (notify team)
  if (/\b(demo|trial|price|pricing|cost|quote|buy|purchase|book|schedule|pilot|interested|install)\b/.test(q)) {
    if (visitor) {
      return {
        reply: `Certainly${name}! I've shared your demo/enquiry request with our team. They will contact you at ${visitor.email} shortly, or you can reach us at +91-9502448850.`,
        topic: 'demo',
        shouldNotify: true,
      };
    }
    return {
      reply: 'Certainly! Please share your name and email in the form above so our team can contact you about a demo.',
      topic: 'demo',
      shouldNotify: false,
    };
  }

  // 5. How does it work / Working process (also handles follow-up "how does it work?" after TORUS)
  if (
    /\b(how\s*(does|do)?\s*(it|torus|this|the\s*system)\s*work|how\s*it\s*works|working|process|operate|doctor\s*station|patient\s*station|stations)\b/.test(q) ||
    (lastTopic === 'torus' && /\b(how|explain|process|work)\b/.test(q))
  ) {
    return {
      reply:
        'TORUS works through two connected stations: at the Doctor Station, the radiologist moves a handheld controller while viewing live ultrasound images and video; at the Patient Station, a robotic arm mirrors those movements in real time while a local health worker assists the patient.',
      topic: 'how_it_works',
      shouldNotify: true,
    };
  }

  // 6. What is TORUS?
  if (/\b(what\s*is\s*torus|about\s*torus|tell\s*me\s*about\s*torus|torus)\b/.test(q) && !/\b(patent|licen[cs]e|cdsco|trial|aiims|iit|application|benefit)\b/.test(q)) {
    return {
      reply:
        'TORUS is a tele-operated robotic ultrasound system built by PlebC Innovations. It enables radiologists to perform real-time ultrasound examinations remotely for patients at distant health centres.',
      topic: 'torus',
      shouldNotify: true,
    };
  }

  // 7. Services / What PlebC offers
  if (/\b(service|services|what\s*do\s*you\s*(do|offer)|solutions|product|products|offering)\b/.test(q)) {
    return {
      reply:
        'PlebC Innovations develops TORUS, a tele-operated robotic ultrasound system that makes ultrasound diagnostics accessible remotely—supporting diagnostic scans (pregnancy, cancer, cardiac), interventional radiology, remote patient monitoring, tele-rehabilitation, biopsy procedures, and training/simulation.',
      topic: 'services',
      shouldNotify: true,
    };
  }

  // 8. Applications / Medical use cases
  if (/\b(application|applications|use\s*case|used\s*for|pregnancy|cancer|cardiac|biopsy|rehab|interventional)\b/.test(q)) {
    return {
      reply:
        'TORUS supports remote diagnostic ultrasound (including pregnancy, cancer, and cardiac care) as well as interventional radiology, remote patient monitoring and assessment, tele-rehabilitation, training and simulation, biopsy procedures, and tele-examination.',
      topic: 'applications',
      shouldNotify: true,
    };
  }

  // 9. Patents, CDSCO licence, clinical validation, partners
  if (/\b(patent|licen[cs]e|cdsco|md-13|approv|validat|clinical|aiims|iit|test|partner|collaborat)\b/.test(q)) {
    return {
      reply:
        'TORUS is protected by Indian Patent No. 572674 ("An Ultrasound Imaging System", granted Oct 2025) and holds a CDSCO Form MD-13 test licence (Nov 2025). It has also been tested remotely between radiologists at AIIMS Bhopal and TORUS at IITI Drishti CPS Foundation, IIT Indore.',
      topic: 'validation',
      shouldNotify: true,
    };
  }

  // 10. Benefits / Who is it for
  if (/\b(benefit|benefits|advantage|why\s*torus|who\s*is\s*it\s*for|radiologist|hospital|patient)\b/.test(q)) {
    return {
      reply:
        'TORUS helps radiologists extend their expertise across multiple centres without travelling, enables hospitals and clinics to offer specialist scans locally, and saves patients long-distance travel for timely ultrasound diagnostics.',
      topic: 'benefits',
      shouldNotify: true,
    };
  }

  // 11. Careers / Internships
  if (/\b(career|careers|job|jobs|intern|internship|hiring|apply|vacancy)\b/.test(q)) {
    return {
      reply:
        'You can apply for open roles and internships at PlebC Innovations via the Careers link in our top navigation bar, or email admin@plebc.com.',
      topic: 'careers',
      shouldNotify: true,
    };
  }

  // 12. Contact / Address / Phone / Email
  if (/\b(contact|address|location|office|hyderabad|phone|number|call|email|reach)\b/.test(q)) {
    return {
      reply:
        'You can reach PlebC Innovations at +91-9502448850 or admin@plebc.com. Our office is located at Plot no. 1234, Venkata Ramana Colony, Kukatpally, Hyderabad, Telangana 500085.',
      topic: 'contact',
      shouldNotify: true,
    };
  }

  // 13. Contextual follow-up ("tell me more", "more details", "explain more")
  if (/\b(more|detail|details|explain|elaborate)\b/.test(q) && lastTopic) {
    if (lastTopic === 'torus' || lastTopic === 'how_it_works') {
      return {
        reply: `${nameComma}at the Doctor Station, the radiologist uses a handheld probe controller with live ultrasound and video feeds, while the Patient Station's robotic arm replicates those movements on the patient with a local health worker present.`,
        topic: 'how_it_works',
        shouldNotify: true,
      };
    }
    if (lastTopic === 'validation') {
      return {
        reply: `${nameComma}PlebC has been supported by BIRAC, IITI Drishti CPS Foundation, AIC Banasthali Vidyapith, SRIX, ASPIRE (University of Hyderabad), AIIMS, IKP, AIC-CCMB, IIT Hyderabad, FORGE, and MSME.`,
        topic: 'validation',
        shouldNotify: true,
      };
    }
  }

  // 14. Honest fallback when information is not on the site
  if (visitor) {
    return {
      reply: `I don't have the exact details on that right now, ${visitor.name}, so I've forwarded your question to the PlebC team. They will get back to you at ${visitor.email}, or you can reach us at admin@plebc.com / +91-9502448850.`,
      topic: lastTopic,
      shouldNotify: true,
    };
  }

  return {
    reply:
      "I don't have the exact details on that right now, but I'd be happy to connect you with the PlebC team. Please share your name and email in the form above, or contact us at admin@plebc.com / +91-9502448850.",
    topic: lastTopic,
    shouldNotify: false,
  };
}
