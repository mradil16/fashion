
const randomChoice = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const LIGHTING_OPTIONS = [
  "natural morning golden hour light",
  "natural evening golden hour light",
  "soft, diffused window light indoors",
  "open shade in midday sun",
  "dramatic, high-contrast studio lighting",
  "moody, low-key lighting",
];

export const COMPOSITION_EXTRAS = [
  "using a winding road as a leading line",
  "framed by a rustic doorway",
  "using a fence to guide the eye",
  "framed by large, old trees",
  "with a clean, minimalist background",
  "using the architecture of a modern building as leading lines",
  "framed by a large window",
];

export const ANGLES = [
  "shot from a dramatic low angle",
  "shot from a slightly high angle for context",
  "shot at eye level for a direct connection",
  "a dynamic side profile shot",
];

export const DEPTH_OF_FIELD = [
  "with a shallow depth of field (f/1.8) for creamy bokeh",
  "with a deep depth of field (f/11) to keep the scene sharp",
  "a selective focus on the subject's eyes",
];

export const SUBJECTS = [
    "A male model in a tailored wool suit",
    "A man in a rugged leather jacket and jeans",
    "A stylish man in a sharp tuxedo",
    "A model wearing avant-garde designer fashion",
    "A man in a casual linen shirt and trousers",
    "A professional in a modern business suit",
    "An athlete in high-end sportswear",
];

export const SCENES = [
    "on a deserted city street at dawn",
    "in a minimalist, modern apartment",
    "against a backdrop of dramatic mountains",
    "in a lush, green forest",
    "on a rooftop overlooking the city skyline at dusk",
    "inside a vintage library with warm lighting",
    "on a windswept beach with dramatic clouds",
];

export const generatePrompt = (): string => {
    const subject = randomChoice(SUBJECTS);
    const scene = randomChoice(SCENES);
    const lighting = randomChoice(LIGHTING_OPTIONS);
    const angle = randomChoice(ANGLES);
    const composition = randomChoice(COMPOSITION_EXTRAS);
    const dof = randomChoice(DEPTH_OF_FIELD);

    return `
      Men's fashion photography, ultra 4k, professional shot.
      ${subject} ${scene}.
      Captured with ${lighting}, ${angle}.
      Compositionally, ${composition}, ${dof}.
      The focus is tack-sharp on the subject, avoiding motion blur.
      Post-processing is subtle, enhancing clarity, contrast, and white balance for a natural yet polished look.
    `.replace(/\s+/g, ' ').trim();
};
