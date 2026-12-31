// Question content for the survey prototype.
// All question and answer content lives here, separate from application logic in app.js.

const SURVEY = {
  framing:
    "By December 31, 2027, what level of progress do you expect the Democratic Party to achieve toward the following objective?",

  predictionAnswers: [
    {
      id: "fully-accomplished",
      label: "Fully accomplished",
      definition: "The stated objective is achieved.",
    },
    {
      id: "substantial-progress",
      label: "Substantial progress",
      definition: "Meaningful advances toward the objective.",
    },
    {
      id: "limited-progress",
      label: "Limited progress",
      definition: "Small but tangible improvements.",
    },
    {
      id: "restoration-without-reform",
      label: "Restoration without reform",
      definition: "Previous policies reinstated without addressing their shortcomings.",
    },
    {
      id: "performative-action",
      label: "Performative action",
      definition:
        "Cosmetic changes, announcements, or symbolic gestures without meaningful results.",
    },
    {
      id: "no-action",
      label: "No action",
      definition: "No discernible effort toward the objective.",
    },
    {
      id: "unsure",
      label: "Unsure",
      definition: "No confident prediction.",
    },
  ],

  // Predictions that trigger the conditional follow-up question.
  followUpTriggers: [
    "limited-progress",
    "restoration-without-reform",
    "performative-action",
    "no-action",
  ],

  followUpPrompt:
    "Select the one primary reason you anticipate for this outcome.",

  followUpOptions: [
    "We didn't have the votes.",
    "Now isn't the right time.",
    "We need bipartisan support.",
    "We have to be realistic.",
    "We need to focus on winning elections.",
    "We've made significant progress.",
    "We don't have the authority.",
    "We need to protect our incumbents.",
    "We need to maintain party unity.",
    "We're exploring all our options.",
    "We need to work with industry.",
    "Genuine political or procedural limitations.",
    "Other / Unsure.",
  ],

  questions: [
    {
      id: "citizens-united",
      objective:
        "Overturning Citizens United and restricting unlimited political spending.",
    },
    {
      id: "minimum-wage",
      objective: "Raising the federal minimum wage.",
    },
    {
      id: "congressional-oversight",
      objective:
        "Reasserting congressional oversight and limiting excessive presidential power.",
    },
  ],
};
