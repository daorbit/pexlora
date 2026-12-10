import "server-only";
import { generateJson } from "@/lib/ai/cloudflare";
import { AI_MODELS } from "@/lib/ai/models";
import { cleanRules, FORM_KIT_KINDS, type FormKitRules } from "@/lib/form-kit/rules";

const schema = {
  type: "object",
  properties: {
    uploads: {
      type: "array",
      items: {
        type: "object",
        properties: {
          kind: { type: "string", enum: [...FORM_KIT_KINDS] },
          label: { type: "string" },
          width: { type: "number" },
          height: { type: "number" },
          minKb: { type: "number" },
          maxKb: { type: "number" },
        },
        required: ["kind", "label", "width", "height", "minKb", "maxKb"],
      },
    },
    declarationText: { type: "string" },
  },
  required: ["uploads", "declarationText"],
};

const SYSTEM_PROMPT = [
  "You read the document upload rules in an Indian exam, job or government application notice and return them as JSON.",
  "uploads: one item per image the candidate must upload (photograph, signature, left thumb impression, handwritten declaration). Skip certificates, caste or ID documents and anything uploaded as PDF.",
  "kind: photo, signature, thumb or declaration. label: a short name such as Photo, Signature, Left thumb impression or Handwritten declaration.",
  "width and height: in pixels, width first as written (200 x 230 means width 200, height 230). If the size is given in cm or mm with a DPI, convert to pixels at that DPI; with no DPI use 200. Use 0 when no size is given.",
  "minKb and maxKb: file size limits in KB (1 MB = 1024 KB). Use 0 when not given.",
  "declarationText: the exact declaration text the candidate must handwrite, if the notice includes it, else an empty string.",
  "Only use numbers that appear in the text. Never invent a size.",
].join(" ");

export async function readFormRules(notice: string): Promise<FormKitRules> {
  const result = await generateJson<{ uploads?: unknown; declarationText?: unknown }>(
    [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: notice },
    ],
    schema,
    600,
    AI_MODELS.structure,
  );
  return cleanRules(result);
}
