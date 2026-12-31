import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateRegistrationAmount,
  validateRegistrationDetails,
} from "../src/utils/registrationPayment.js";

const validRegistration = (participantCategory) => ({
  title: "Dr",
  firstName: "Ada",
  lastName: "Lovelace",
  certificateName: "Ada Lovelace",
  dateOfBirth: "1990-01-01",
  nationality: "Malaysian",
  department: "Research",
  institution: "University",
  mobile: "+60123456789",
  email: "ada@example.com",
  participantCategory,
  presentationCategory: "Oral",
  presentationType: "Physical",
  termsAccepted: true,
});

test("validates the roles currently offered by the registration form", () => {
  for (const role of ["Presenter", "Listener", "Plenary Speaker"]) {
    assert.equal(
      validateRegistrationDetails(validRegistration(role)).participantCategory,
      role,
    );
  }
});

test("calculates presenter fees from the current fee catalog", () => {
  const pricing = calculateRegistrationAmount(
    {
      presentationType: "Physical",
      feeCategory:
        "Academicians / Delegates / Research Scholars (Presentation Only)",
      feePeriod: "earlyBird",
      journalId: null,
      addonIds: [],
      membership: false,
    },
    "Presenter",
  );

  assert.equal(pricing.amount, 50350);
  assert.equal(pricing.selection.feePeriod, "earlyBird");
});

test("includes publication support, add-ons, and membership in the order total", () => {
  const pricing = calculateRegistrationAmount(
    {
      presentationType: "Physical",
      feeCategory:
        "Academicians / Delegates / Research Scholars (Presentation Only)",
      feePeriod: "standard",
      journalId: "q1",
      addonIds: ["abstract-cover"],
      membership: true,
    },
    "Presenter",
  );

  assert.equal(pricing.amount, 375770);
});

test("calculates the common Scopus fee and role-specific virtual fees", () => {
  const scopusPricing = calculateRegistrationAmount(
    {
      presentationType: "Virtual",
      feeCategory: "UG/PG Students (Presentation Only)",
      feePeriod: "Presentation + Scopus Publication",
      journalId: null,
      addonIds: [],
      membership: false,
    },
    "Presenter",
  );
  const listenerPricing = calculateRegistrationAmount(
    {
      presentationType: "Virtual",
      feeCategory: "Listener / Non-Presenter",
      feePeriod: "standard",
      journalId: null,
      addonIds: [],
      membership: false,
    },
    "Listener",
  );
  const plenaryPricing = calculateRegistrationAmount(
    {
      presentationType: "Physical",
      feeCategory: "Plenary Speaker",
      feePeriod: "standard",
      journalId: null,
      addonIds: [],
      membership: false,
    },
    "Plenary Speaker",
  );

  assert.equal(scopusPricing.amount, 105894);
  assert.equal(listenerPricing.amount, 10600);
  assert.equal(plenaryPricing.amount, 42294);
});

test("rejects fee categories that do not belong to the selected role", () => {
  assert.throws(
    () =>
      calculateRegistrationAmount(
        {
          presentationType: "Physical",
          feeCategory: "Plenary Speaker",
          feePeriod: "standard",
          journalId: null,
          addonIds: [],
          membership: false,
        },
        "Presenter",
      ),
    /selected registration fee is not valid/,
  );
});

test("rejects plenary periods not present in the current fee catalog", () => {
  assert.throws(
    () =>
      calculateRegistrationAmount(
        {
          presentationType: "Physical",
          feeCategory: "Plenary Speaker",
          feePeriod: "onSpot",
          journalId: null,
          addonIds: [],
          membership: false,
        },
        "Plenary Speaker",
      ),
    /selected registration fee is not valid/,
  );
});
