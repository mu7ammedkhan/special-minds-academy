import { GUIDE_CATEGORIES, type Guide, type GuideCategory } from "./types";
import { plainText } from "./text";
import { guide as whatIsIbt } from "./what-is-ibt";
import { guide as howToBecomeAnIbtInTheUae } from "./how-to-become-an-ibt-in-the-uae";
import { guide as ibtRequirements } from "./ibt-requirements";
import { guide as ibtVsAbatVsRbt } from "./ibt-vs-abat-vs-rbt";
import { guide as whatIsAbat } from "./what-is-abat";
import { guide as abatRequirements } from "./abat-requirements";
import { guide as ibaRequirements } from "./iba-requirements";
import { guide as ibaVsBcbaVsQba } from "./iba-vs-bcba-vs-qba";
import { guide as canIBecomeAnRbtOrBcbaInTheUae } from "./can-i-become-an-rbt-or-bcba-in-the-uae";
import { guide as abaCareerPathUae } from "./aba-career-path-uae";
import { guide as abaTrainingInDubai } from "./aba-training-in-dubai";
import { guide as shadowTeacherTrainingUae } from "./shadow-teacher-training-uae";
import { guide as ibtExam } from "./ibt-exam";
import { guide as ibtSupervisedPracticeHours } from "./ibt-supervised-practice-hours";
import { guide as ibtTrainingSyllabus } from "./ibt-training-syllabus";
import { guide as whatIsQaspS } from "./what-is-qasp-s";
import { guide as abaTherapistLicenceUae } from "./aba-therapist-licence-uae";
import { guide as shadowTeacherQualificationsUae } from "./shadow-teacher-qualifications-uae";
import { guide as abaTherapistInterviewQuestions } from "./aba-therapist-interview-questions";
import { guide as functionsOfBehaviour } from "./functions-of-behaviour";
import { guide as reinforcementInAba } from "./reinforcement-in-aba";
import { guide as promptingAndPromptFading } from "./prompting-and-prompt-fading";
import { guide as discreteTrialTraining } from "./discrete-trial-training";
import { guide as abaDataCollectionMethods } from "./aba-data-collection-methods";
import { guide as taskAnalysisAndChaining } from "./task-analysis-and-chaining";
import { guide as shapingInAba } from "./shaping-in-aba";
import { guide as tokenEconomy } from "./token-economy";
import { guide as verbalOperants } from "./verbal-operants";
import { guide as naturalEnvironmentTeaching } from "./natural-environment-teaching";
import { guide as generalisationAndMaintenance } from "./generalisation-and-maintenance";
import { guide as modellingAndVideoModelling } from "./modelling-and-video-modelling";
import { guide as visualSupports } from "./visual-supports";
import { guide as pairingAndRapport } from "./pairing-and-rapport";
import { guide as preferenceAssessments } from "./preference-assessments";
import { guide as functionalBehaviourAssessment } from "./functional-behaviour-assessment";
import { guide as functionalCommunicationTraining } from "./functional-communication-training";
import { guide as antecedentStrategies } from "./antecedent-strategies";
import { guide as extinctionAndExtinctionBursts } from "./extinction-and-extinction-bursts";
import { guide as motivatingOperations } from "./motivating-operations";
import { guide as behaviourInterventionPlan } from "./behaviour-intervention-plan";
import { guide as vbMappAbllsAfls } from "./vb-mapp-ablls-afls";
import { guide as abaGraphs } from "./aba-graphs";
import { guide as abaSessionNotes } from "./aba-session-notes";
import { guide as abaEthicsForTherapists } from "./aba-ethics-for-therapists";

export { GUIDE_CATEGORIES };
export type { Guide, GuideCategory };

/** Every published guide, in the order the guides page lists them within a category. */
export const GUIDES: Guide[] = [
  whatIsIbt,
  howToBecomeAnIbtInTheUae,
  ibtRequirements,
  ibtTrainingSyllabus,
  ibtSupervisedPracticeHours,
  ibtExam,
  ibtVsAbatVsRbt,
  whatIsAbat,
  abatRequirements,
  ibaRequirements,
  ibaVsBcbaVsQba,
  whatIsQaspS,
  canIBecomeAnRbtOrBcbaInTheUae,
  abaCareerPathUae,
  abaTrainingInDubai,
  shadowTeacherTrainingUae,
  shadowTeacherQualificationsUae,
  abaTherapistLicenceUae,
  abaTherapistInterviewQuestions,
  functionsOfBehaviour,
  reinforcementInAba,
  promptingAndPromptFading,
  discreteTrialTraining,
  taskAnalysisAndChaining,
  shapingInAba,
  tokenEconomy,
  verbalOperants,
  naturalEnvironmentTeaching,
  generalisationAndMaintenance,
  modellingAndVideoModelling,
  visualSupports,
  pairingAndRapport,
  preferenceAssessments,
  abaDataCollectionMethods,
  functionalBehaviourAssessment,
  functionalCommunicationTraining,
  antecedentStrategies,
  extinctionAndExtinctionBursts,
  motivatingOperations,
  behaviourInterventionPlan,
  vbMappAbllsAfls,
  abaGraphs,
  abaSessionNotes,
  abaEthicsForTherapists,
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

export const guidesIn = (category: GuideCategory) => GUIDES.filter((g) => g.category === category);

/** Words of prose a reader actually reads, for the "x min read" line. */
export function readingMinutes(g: Guide) {
  const parts: string[] = [g.answer];
  for (const s of g.sections)
    for (const b of s.blocks) {
      if (b.type === "p") parts.push(b.text);
      else if (b.type === "list") parts.push(...b.items);
      else if (b.type === "steps") parts.push(...b.items.flatMap((i) => [i.title, i.body]));
      else if (b.type === "table") parts.push(...b.rows.flat());
      else parts.push(b.title, b.text);
    }
  for (const f of g.faqs) parts.push(f.q, f.a);
  const words = plainText(parts.join(" ")).split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 220));
}
