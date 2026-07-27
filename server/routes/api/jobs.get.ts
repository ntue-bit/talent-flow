import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";

export default defineHandler(async (event) => {
  const body = await readBody<{ employer_id?: string }>(event);
  if (!body?.employer_id) {
    throw createError({ statusCode: 400, statusMessage: "employer_id is required" });
  }
  return { ok: true, employer_id: body.employer_id };
});