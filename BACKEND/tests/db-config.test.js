import test from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";

import { resolveMongoUri, resolveDnsServers } from "../config/db.js";
import { generateOtp, gentoken } from "../config/token.js";
import { resolveLoginQuery, resolveSignupIdentity } from "../controllers/auth.controllers.js";
import { extractAssistantText, getAssistantMessageError } from "../controllers/assistant.controllers.js";
import { calculateAssessmentScore } from "../controllers/user.controllers.js";

test("uses the local MongoDB URI when MONGO_URI is missing", () => {
  assert.equal(resolveMongoUri(), "mongodb://localhost:27017/healthassessment");
});

test("parses DNS servers only when they are explicitly configured", () => {
  assert.deepEqual(resolveDnsServers("1.1.1.1, 8.8.8.8"), ["1.1.1.1", "8.8.8.8"]);
  assert.deepEqual(resolveDnsServers(""), []);
});

test("creates a 6-digit OTP and a 7-day token lifetime", async () => {
  const otp = generateOtp();
  assert.match(otp, /^\d{6}$/);

  const token = await gentoken("123");
  const payload = jwt.decode(token);

  assert.equal(payload.exp - payload.iat, 7 * 24 * 60 * 60);
});

test("accepts either an email or a phone number for login", () => {
  const emailQuery = resolveLoginQuery("user@example.com");
  const phoneQuery = resolveLoginQuery("+1 (555) 123-4567");

  assert.deepEqual(emailQuery.$or[0], { email: "user@example.com" });
  assert.deepEqual(phoneQuery.$or[1], { phone: "15551234567" });
});

test("accepts either an email or phone number for signup", () => {
  const emailIdentity = resolveSignupIdentity({ email: "user@example.com", phone: "" });
  const phoneIdentity = resolveSignupIdentity({ email: "", phone: "+1 (555) 123-4567" });

  assert.equal(emailIdentity.email, "user@example.com");
  assert.equal(phoneIdentity.phone, "15551234567");

  assert.throws(() => resolveSignupIdentity({ email: "", phone: "" }), /Email or phone number is required/i);
});

test("calculates a health assessment score from questionnaire answers", () => {
  const score = calculateAssessmentScore({
    energy: "High",
    sleep: "Good",
    stress: "Low",
    mood: "Great"
  });

  assert.equal(score, 90);
});

test("validates assistant conversation messages and requires a latest user message", () => {
  assert.equal(getAssistantMessageError([{ role: "user", content: "How can I sleep better?" }]), null);
  assert.match(getAssistantMessageError([{ role: "assistant", content: "Hello" }]), /latest conversation message/i);
  assert.match(getAssistantMessageError([{ role: "user", content: " " }]), /valid role/i);
});

test("extracts assistant text from a Responses API result", () => {
  assert.equal(
    extractAssistantText({ output: [{ content: [{ type: "output_text", text: "Take a short walk." }] }] }),
    "Take a short walk."
  );
  assert.equal(extractAssistantText({ output: [] }), null);
});
