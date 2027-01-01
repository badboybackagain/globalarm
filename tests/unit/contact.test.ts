import assert from "node:assert/strict";
import { test } from "node:test";

import {
  enquiryMailto,
  MESSAGE_LIMIT,
  validateEnquiry,
  type Enquiry,
} from "../../src/lib/contact/validate.ts";

const valid: Enquiry = {
  name: "Asha Rao",
  organisation: "Example Works",
  email: "asha@example.com",
  phone: "",
  service: "loan-syndication",
  message: "We are planning a plant expansion next year.",
  consent: true,
};

test("accepts a complete enquiry, with phone optional", () => {
  assert.deepEqual(validateEnquiry(valid), {});
  assert.deepEqual(validateEnquiry({ ...valid, phone: "+91 94220 00000" }), {});
});

test("reports every problem, in the order of the form", () => {
  const errors = validateEnquiry({
    name: " ",
    organisation: "",
    email: "asha@example",
    phone: "call me",
    service: "",
    message: "Help",
    consent: false,
  });
  assert.deepEqual(Object.keys(errors), [
    "name",
    "organisation",
    "email",
    "phone",
    "service",
    "message",
    "consent",
  ]);
});

test("limits the message length", () => {
  const at = { ...valid, message: "a".repeat(MESSAGE_LIMIT) };
  assert.equal(validateEnquiry(at).message, undefined);
  const over = { ...valid, message: "a".repeat(MESSAGE_LIMIT + 1) };
  assert.match(validateEnquiry(over).message!, /1201/);
});

test("encodes the prepared email so text cannot add headers", () => {
  const link = enquiryMailto(
    "to@example.com",
    { ...valid, message: "Line one\n&bcc=other@example.com ?x=1 व्यवसाय" },
    "Loan Syndication",
  );
  const url = new URL(link);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.match(url.searchParams.get("body")!, /&bcc=other@example\.com/);
  assert.match(url.searchParams.get("body")!, /व्यवसाय/);
});
