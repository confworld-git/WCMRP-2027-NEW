import { useRef, useState } from "react";
import "./RegistrationFee.css";
import data from "./registrationFees.json";
import View from "./View/View";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  BookOpenText,
  FileText,
  MapPin,
  Presentation,
  UsersRound,
  Headphones,
  Mic,
  BadgeQuestionMark,
  BadgeDollarSign,
  PackagePlus,
  UserRound,
  CreditCard,
} from "lucide-react";

import Fees from "./Registration_fees_new.json";

const MEMBERSHIP_FEE_CENTS = 2000;
const MEMBERSHIP_DISCOUNT_RATE = 0.05;
const CONVENIENCE_FEE_RATE = 0.06;
const FEE_COLUMN_LABELS = {
  earlyBird: "Early Bird (USD)",
  standard: "Standard (USD)",
  onSpot: "On Spot (USD)",
};
const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: data.currency,
});

const formatCurrency = (cents) => currencyFormatter.format(cents / 100);

const loadRazorpayCheckout = () => {
  if (window.Razorpay) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = resolve;
    script.onerror = () => {
      script.remove();
      reject(new Error("Could not load Razorpay Checkout."));
    };
    document.body.appendChild(script);
  });
};

const publicationSupport = [
  {
    id: "q1",
    journal: "Q1 Indexed Journal",
    badge: "Exclusive Offer",
    offerPrice: 3000,
    regularPrice: 3500,
    save: 500,
  },
  {
    id: "q2",
    journal: "Q2 Indexed Journal",
    badge: "Exclusive Offer",
    offerPrice: 2000,
    regularPrice: 2500,
    save: 500,
  },
  {
    id: "q3",
    journal: "Q3 Indexed Journal",
    badge: "Exclusive Offer",
    offerPrice: 1600,
    regularPrice: 2000,
    save: 400,
  },
  {
    id: "q4",
    journal: "Q4 Indexed Journal",
    badge: "Exclusive Offer",
    offerPrice: 1000,
    regularPrice: 1500,
    save: 500,
  },
];

const addons = [
  {
    id: "tour",
    title: "Post Conference Tour",
    description: "Physical Participants Only",
    price: 100,
    currency: "USD",
  },
  {
    id: "abstract-cover",
    title: "Graphical Abstract & Cover Letter",
    description: "Professional design",
    price: 50,
    currency: "USD",
  },
  {
    id: "format-research",
    title: "Journal Formatting",
    description: "Research Paper",
    price: 100,
    currency: "USD",
  },
  {
    id: "format-review",
    title: "Journal Formatting",
    description: "Review Paper",
    price: 200,
    currency: "USD",
  },
  {
    id: "ppt",
    title: "PPT Formatting & Illustration",
    description: "Conference presentation",
    price: 75,
    currency: "USD",
  },
];

const addonIcons = {
  tour: MapPin,
  "abstract-cover": BookOpenText,
  "format-research": FileText,
  "format-review": FileText,
  ppt: Presentation,
};

function FeeTable({
  title,
  columns,
  rows,
  attendanceMode,
  selectedFee,
  setFee,
}) {
  return (
    <section className="fee-section">
      <h2>{title}</h2>
      <div className="fee-rate-groups">
        {rows.map((row) => (
          <section className="fee-rate-group" key={row.id}>
            <h3>{row.category}</h3>
            {row.note && <p>{row.note}</p>}
            <div className="fee-rate-cards">
              {row.fees.map((amount, index) => {
                const column = columns[index];
                const isSelected =
                  selectedFee?.presentationType === attendanceMode &&
                  selectedFee.category === row.category &&
                  selectedFee.column === column;

                return (
                  <label
                    className={`fee-rate-card${isSelected ? " is-selected" : ""}`}
                    key={column}
                  >
                    <input
                      type="radio"
                      name="registration_fee"
                      value={`${row.category}|${column}|${amount}`}
                      checked={isSelected}
                      onChange={() =>
                        setFee({
                          id: row.id,
                          category: row.category,
                          column,
                          amount,
                          presentationType: attendanceMode,
                        })
                      }
                    />
                    <span className="fee-rate-card__period">
                      {FEE_COLUMN_LABELS[column] ?? column}
                    </span>
                    <strong>${amount}</strong>
                    {column === "Presentation + Scopus Publication" && (
                      <span className="fee-rate-card__note">
                        Same price for every category
                      </span>
                    )}
                    {column === "earlyBird" && (
                      <span className="fee-rate-card__note">
                        Until 24 May 2027
                      </span>
                    )}
                    {column === "standard" && (
                      <span className="fee-rate-card__note">
                        After the early-bird deadline
                      </span>
                    )}
                    {column === "onSpot" && (
                      <span className="fee-rate-card__note">At the venue</span>
                    )}
                  </label>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

const FeeForm = () => {
  const navigate = useNavigate();
  const formRef = useRef(null);
  const stepperRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [fee, setFee] = useState(null);
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [attendanceMode, setAttendanceMode] = useState("Physical");
  const [presentationFormat, setPresentationFormat] = useState("Oral");
  const [selectedJournalId, setSelectedJournalId] = useState(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [discount, setDiscount] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const selectedJournal = publicationSupport.find(
    (offer) => offer.id === selectedJournalId,
  );
  const selectedAddons = addons.filter((item) =>
    selectedAddonIds.includes(item.id),
  );
  const roleFees = Fees.find((role) => role.title === selectedRole);
  const categoryFees =
    roleFees?.fees.filter((item) => item.id !== "presentation-scopus") ?? [];
  const selectedCategoryFee = categoryFees.find(
    (item) => item.category === selectedCategory,
  );
  const attendanceFees = selectedCategoryFee?.[attendanceMode.toLowerCase()];
  const feeColumns = (
    attendanceMode === "Physical"
      ? ["earlyBird", "standard", "onSpot", "Presentation + Scopus Publication"]
      : ["standard", "Presentation + Scopus Publication"]
  ).filter((column) => typeof attendanceFees?.[column] === "number");
  const feeRows =
    selectedCategoryFee && feeColumns.length > 0
      ? [
          {
            id: selectedCategoryFee.id,
            category: selectedCategoryFee.category,
            note: selectedCategoryFee.note,
            fees: feeColumns.map((column) => attendanceFees[column]),
          },
        ]
      : [];
  const registrationFeeCents = Math.round((fee?.amount ?? 0) * 100);
  const journalSupportCents = Math.round(
    (selectedJournal?.offerPrice ?? 0) * 100,
  );
  const addonsCents = selectedAddons.reduce(
    (total, item) => total + Math.round(item.price * 100),
    0,
  );
  const combinedSubtotalCents =
    registrationFeeCents + journalSupportCents + addonsCents;
  const membershipDiscountCents = discount
    ? Math.round(registrationFeeCents * MEMBERSHIP_DISCOUNT_RATE)
    : 0;
  const membershipFeeCents = discount ? MEMBERSHIP_FEE_CENTS : 0;
  const subtotalCents =
    combinedSubtotalCents - membershipDiscountCents + membershipFeeCents;
  const convenienceCents = Math.round(subtotalCents * CONVENIENCE_FEE_RATE);
  const totalCents = subtotalCents + convenienceCents;
  const hasSelectedPrices = Boolean(
    fee || selectedJournal || selectedAddons.length || discount,
  );
  const steps = [
    { label: "Your role", Icon: UsersRound },
    { label: "Select price", Icon: BadgeDollarSign },
    { label: "Add-ons", Icon: PackagePlus },
    { label: "Your details", Icon: UserRound },
    { label: "Payment", Icon: CreditCard },
  ];

  const scrollToStepper = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const stepper = stepperRef.current;
        if (!stepper) return;

        const stickyHeader = document.querySelector(".navbar");
        const headerOffset = stickyHeader?.getBoundingClientRect().height ?? 0;

        const top =
          window.scrollY +
          stepper.getBoundingClientRect().top -
          headerOffset -
          16;

        window.scrollTo({
          top: Math.max(0, top),
          behavior: "smooth",
        });
      });
    });
  };

  const goToNextStep = () => {
    const activePanel = formRef.current?.querySelector(
      `[data-step="${currentStep}"]`,
    );
    if (!activePanel) {
      return;
    }

    const invalidControl = Array.from(
      activePanel.querySelectorAll("[required]"),
    ).find((control) => !control.checkValidity());
    if (invalidControl) {
      invalidControl.reportValidity();
      return;
    }

    if (currentStep === 2 && !fee) {
      toast.error("Please select a registration fee.");
      return;
    }

    setCurrentStep((step) => Math.min(step + 1, steps.length));
    scrollToStepper();
  };

  const handleCheckout = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!fee) {
      toast.error("Please select a registration fee.");
      return;
    }

    const formData = new FormData(form);
    const registration = {
      title: formData.get("Title"),
      firstName: formData.get("first_name"),
      lastName: formData.get("last_name"),
      certificateName: formData.get("certificate_name"),
      dateOfBirth: formData.get("DOB"),
      nationality: formData.get("nationality"),
      department: formData.get("department"),
      institution: formData.get("institution"),
      mobile: formData.get("number"),
      email: formData.get("email"),
      participantCategory: formData.get("participant_category"),
      presentationCategory:
        formData.get("presentation_Category") === "oral" ? "Oral" : "Poster",
      presentationType: formData.get("presentation_Type"),
      termsAccepted: formData.get("termsAccepted") === "true",
    };
    const selection = {
      presentationType: fee.presentationType,
      feeCategory: fee.category,
      feePeriod: fee.column,
      journalId: selectedJournalId,
      addonIds: selectedAddonIds,
      membership: discount,
    };
    setIsCheckingOut(true);

    try {
      const { data: order } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/registration-payments/orders`,
        {
          registration,
          selection,
        },
      );

      if (
        !order ||
        typeof order !== "object" ||
        order.success !== true ||
        typeof order.keyId !== "string" ||
        !order.keyId ||
        typeof order.orderId !== "string" ||
        !order.orderId ||
        !Number.isSafeInteger(order.amount) ||
        order.amount <= 0 ||
        order.currency !== data.currency
      ) {
        throw new Error("The payment order response was invalid.");
      }
      if (order.amount !== totalCents) {
        throw new Error(
          "The checkout amount does not match the displayed total. Please refresh and try again.",
        );
      }

      await loadRazorpayCheckout();
      if (!window.Razorpay) {
        throw new Error("Razorpay Checkout did not initialize.");
      }
      let isVerifyingPayment = false;
      let hasPaymentFailed = false;
      let paymentStateUpdates = Promise.resolve();
      const queuePaymentStateUpdate = (update) => {
        const nextUpdate = paymentStateUpdates.then(update);
        paymentStateUpdates = nextUpdate.catch(() => {});
        return nextUpdate;
      };
      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "WCMRP",
        description: "Conference registration",
        order_id: order.orderId,
        prefill: {
          name: `${formData.get("first_name")} ${formData.get("last_name")}`,
          email: formData.get("email"),
          contact: formData.get("number"),
        },
        theme: { color: "#010ba8" },
        modal: {
          ondismiss: () => {
            if (isVerifyingPayment) {
              return;
            }
            setIsCheckingOut(false);
            if (hasPaymentFailed) {
              return;
            }
            queuePaymentStateUpdate(() =>
              axios.post(
                `${import.meta.env.VITE_API_URL}/api/registration-payments/orders/${encodeURIComponent(order.orderId)}/cancel`,
              ),
            )
              .then(() => toast("Checkout cancelled. You can try again."))
              .catch((error) => {
                console.error(
                  "Checkout cancellation could not be recorded:",
                  error,
                );
                toast.error(
                  "Checkout closed, but its status could not be recorded. Contact support if you may have been charged.",
                );
              });
          },
        },
        handler: async (paymentResponse) => {
          isVerifyingPayment = true;
          try {
            const { data: verification } = await axios.post(
              `${import.meta.env.VITE_API_URL}/api/registration-payments/verify`,
              paymentResponse,
            );
            if (verification.success !== true) {
              throw new Error(
                verification.message || "Payment verification failed.",
              );
            }

            // ── GA4 / GTM purchase push ──────────────────────────────
            const items = [
              {
                item_id: `${fee.presentationType}_${fee.category}`,
                item_name: `Registration - ${fee.category}`,
                item_category: "Registration",
                item_variant: `${fee.presentationType} / ${FEE_COLUMN_LABELS[fee.column] ?? fee.column}`,
                price: registrationFeeCents / 100,
                discount: membershipDiscountCents / 100,
                quantity: 1,
              },
              ...(selectedJournal
                ? [
                    {
                      item_id: `journal_${selectedJournal.id}`,
                      item_name: selectedJournal.journal,
                      item_category: "Journal Support",
                      price: selectedJournal.offerPrice,
                      quantity: 1,
                    },
                  ]
                : []),
              ...selectedAddons.map((a) => ({
                item_id: a.id,
                item_name: `${a.title} - ${a.description}`,
                item_category: "Add-on",
                price: a.price,
                quantity: 1,
              })),
              ...(discount
                ? [
                    {
                      item_id: "premium_membership",
                      item_name: "Premium Membership",
                      item_category: "Membership",
                      price: membershipFeeCents / 100,
                      quantity: 1,
                    },
                  ]
                : []),
            ];

            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ ecommerce: null });
            window.dataLayer.push({
              event: "Registration",
              conference_name: "WCMRP-2027",
              ecommerce: {
                transaction_id: paymentResponse.razorpay_payment_id,
                value: Number((order.amount / 100).toFixed(2)),
                currency: order.currency,
                items,
              },
            });
            // ─────────────────────────────────────────────────────────
            toast.success(
              verification.message || "Registration payment successful.",
            );
            navigate("/Payment-success-page", {
              state: {
                receipt: {
                  orderId: order.orderId,
                  paymentId: paymentResponse.razorpay_payment_id,
                  amount: order.amount,
                  currency: order.currency,
                  paidAt: new Date().toISOString(),
                  registration,
                  selection: {
                    ...selection,
                    feePeriod: FEE_COLUMN_LABELS[fee.column] ?? fee.column,
                    journal: selectedJournal?.journal ?? null,
                    addons: selectedAddons.map(
                      (addon) => `${addon.title} - ${addon.description}`,
                    ),
                  },
                },
              },
            });
            form.reset();
            setFee(null);
            setSelectedRole("");
            setSelectedCategory("");
            setAttendanceMode("Physical");
            setPresentationFormat("Oral");
            setSelectedJournalId(null);
            setSelectedAddonIds([]);
            setDiscount(false);
            setCurrentStep(1);
          } catch (error) {
            console.error("Registration payment verification failed:", error);
            toast.error(
              error.response?.data?.message ||
                error.message ||
                "Payment was received, but verification failed. Please contact support.",
            );
          } finally {
            isVerifyingPayment = false;
            setIsCheckingOut(false);
          }
        },
      });

      await queuePaymentStateUpdate(() =>
        axios.post(
          `${import.meta.env.VITE_API_URL}/api/registration-payments/orders/${encodeURIComponent(order.orderId)}/start`,
        ),
      );

      checkout.on("payment.submit", () => {
        hasPaymentFailed = false;
        queuePaymentStateUpdate(() =>
          axios.post(
            `${import.meta.env.VITE_API_URL}/api/registration-payments/orders/${encodeURIComponent(order.orderId)}/start`,
          ),
        ).catch((error) => {
          console.error(
            "Registration payment status could not be updated:",
            error,
          );
        });
      });

      checkout.on("payment.failed", (paymentError) => {
        hasPaymentFailed = true;
        toast.error(
          paymentError.error?.description ||
            "Payment attempt failed. You can retry checkout.",
        );

        const metadata = paymentError.error?.metadata;
        if (metadata?.order_id && metadata?.payment_id) {
          queuePaymentStateUpdate(() =>
            axios.post(
              `${import.meta.env.VITE_API_URL}/api/registration-payments/attempts/failed`,
              {
                orderId: metadata.order_id,
                paymentId: metadata.payment_id,
              },
            ),
          ).catch((error) => {
            console.error(
              "Failed payment attempt could not be recorded:",
              error,
            );
          });
        }
      });
      checkout.open();
    } catch (error) {
      console.error("Registration checkout could not be started:", error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Could not start checkout. Please try again.",
      );
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="registration_fees_Form">
      <nav
        ref={stepperRef}
        className="registration-stepper"
        aria-label="Registration steps"
      >
        {steps.map(({ label, Icon: StepIcon }, index) => {
          const stepNumber = index + 1;
          const isComplete = stepNumber < currentStep;

          return (
            <button
              className={`registration-stepper__step${stepNumber === currentStep ? " is-active" : ""}${isComplete ? " is-complete" : ""}`}
              key={label}
              type="button"
              aria-current={stepNumber === currentStep ? "step" : undefined}
              onClick={() => {
                if (stepNumber < currentStep) {
                  setCurrentStep(stepNumber);
                }
              }}
              disabled={stepNumber >= currentStep}
            >
              <span className="registration-stepper__number">{stepNumber}</span>
              <span
                className="registration-stepper__icon"
                aria-hidden="true"
              >
                <StepIcon size={20} strokeWidth={1.9} />
              </span>
              <span className="registration-stepper__label">{label}</span>
            </button>
          );
        })}
      </nav>
      <section
        className={`conference_registration_form${currentStep !== 1 ? " has-summary" : ""}`}
        data-current-step={currentStep}
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
      >
        <form
          ref={formRef}
          id="registration-form"
          className="conf-form"
          onSubmit={handleCheckout}
        >
          <section
            className="registration-step-panel"
            data-step="1"
            hidden={currentStep !== 1}
          >
            <h2 className="registration-step-panel__title">
              Which role are you signing up under?
            </h2>
            <p className="registration-step-panel__description">
              Pick your role for a personalised experience.
            </p>
            <div className="conf-form__grid">
              <fieldset className="participant-roles">
                <div className="participant-roles__grid">
                  {[
                    {
                      value: "Presenter",
                      icon: UsersRound,
                      description:
                        "Oral or poster presentation of your research paper",
                    },
                    {
                      value: "Listener",
                      icon: Headphones,
                      description:
                        "Attend the talks without presenting a paper.",
                    },
                    {
                      value: "Plenary Speaker",
                      icon: Mic,
                      description:
                        "Invited to deliver a keynote or special session",
                    },
                  ].map((role, index) => {
                    const RoleIcon = role.icon;

                    return (
                      <label className="participant-role" key={role.value}>
                        <input
                          type="radio"
                          name="participant_category"
                          value={role.value}
                          checked={selectedRole === role.value}
                          onChange={() => {
                            setSelectedRole(role.value);
                            setSelectedCategory(
                              Fees.find(
                                (feeRole) => feeRole.title === role.value,
                              )?.fees.find(
                                (item) => item.id !== "presentation-scopus",
                              )?.category ?? "",
                            );
                            setFee(null);
                          }}
                          required={currentStep === 1 && index === 0}
                        />
                        <span
                          className="participant-role__marker"
                          aria-hidden="true"
                        >
                          <RoleIcon size={20} strokeWidth={1.8} />
                        </span>
                        <span className="participant-role__copy">
                          <strong>{role.value}</strong>
                          <small>{role.description}</small>
                        </span>
                        <span
                          className="participant-role__check"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                      </label>
                    );
                  })}
                </div>
                <p className="note_card">
                  <UsersRound size={26} />
                  <span>
                    Contact our Academic Partnership Team for discount
                    structures and enhanced institutional benefits.
                  </span>
                </p>
              </fieldset>
            </div>
          </section>

          <section
            className="registration-step-panel"
            data-step="2"
            hidden={currentStep !== 2}
          >
            <h2 className="registration-step-panel__title">
              Select Your Registration Fee
            </h2>
            <fieldset className="conf-form__fieldset attendance-mode-fieldset">
              <legend className="conf-form__label">Attendance Mode</legend>
              <div className="conf-form__choices">
                {[
                  { value: "Physical", label: "In person — Kuala Lumpur" },
                  { value: "Virtual", label: "Virtual" },
                ].map((mode) => (
                  <label className="conf-form__choice" key={mode.value}>
                    <input
                      type="radio"
                      name="presentation_Type"
                      value={mode.value}
                      checked={attendanceMode === mode.value}
                      onChange={() => {
                        setAttendanceMode(mode.value);
                        setFee(null);
                      }}
                      required={currentStep === 2}
                    />
                    <span>{mode.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {selectedRole === "Presenter" ? (
              <>
                <fieldset className="conf-form__fieldset presentation-format-fieldset">
                  <legend className="conf-form__label">
                    Presentation Format
                  </legend>
                  <div className="conf-form__choices">
                    {[
                      { value: "Oral", label: "Oral / Live" },
                      { value: "Poster", label: "Poster" },
                    ].map((mode) => (
                      <label className="conf-form__choice" key={mode.value}>
                        <input
                          type="radio"
                          name="presentation_Category"
                          value={mode.value.toLowerCase()}
                          checked={presentationFormat === mode.value}
                          onChange={() => setPresentationFormat(mode.value)}
                          required={currentStep === 2}
                        />
                        <span>{mode.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="conf-form__fieldset category-fieldset">
                  <legend className="conf-form__label">Category</legend>
                  <div className="conf-form__choices fee-category-choices">
                    {categoryFees.map((item) => (
                      <label className="conf-form__choice" key={item.id}>
                        <input
                          type="radio"
                          name="fee_category"
                          value={item.category}
                          checked={selectedCategory === item.category}
                          onChange={() => {
                            setSelectedCategory(item.category);
                            setFee(null);
                          }}
                          required={currentStep === 2}
                          disabled={!roleFees}
                        />
                        <span>{item.category}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </>
            ) : (
              selectedRole && (
                <input
                  type="hidden"
                  name="presentation_Category"
                  value={presentationFormat.toLowerCase()}
                />
              )
            )}
            {selectedRole && attendanceMode && selectedCategory ? (
              <section className="registration_fee_table">
                <FeeTable
                  title="Registration rate"
                  columns={feeColumns}
                  rows={feeRows}
                  attendanceMode={attendanceMode}
                  selectedFee={fee}
                  setFee={setFee}
                />
              </section>
            ) : (
              <p className="registration-step-panel__hint">
                Choose an attendance mode and category to view registration
                prices.
              </p>
            )}
            {selectedRole === "Presenter" && (
              <>
                <span className="note_card">
                  <BadgeQuestionMark size={26} />
                  Have a quartile preference? Choose from our Q1–Q4 journal
                  support options next.
                </span>
                <span className="warning">
                  *Indicates - UG/PG students only (You have to submit a soft
                  copy of your university/college identity card as a proof)
                </span>
                <span className="warning">
                  *If the same author wishes to present multiple papers, an
                  additional fee of USD 150 will apply for each additional oral
                  or poster presentation.
                </span>
              </>
            )}
            {selectedRole === "Plenary Speaker" && (
              <span className="warning">
                *If the same author wishes to present multiple papers, an
                additional fee of USD 150 will apply for each additional oral or
                poster presentation.
              </span>
            )}
            {selectedRole === "Listener" && (
              <span className="warning">
                Listener registration rates are applicable in USD for all
                countries, with no GST. A 5.8% bank convenience charge applies.
              </span>
            )}
          </section>

          <section
            className="registration-step-panel"
            data-step="3"
            hidden={currentStep !== 3}
          >
            <h2 className="registration-step-panel__title">Add-ons</h2>
            <h3
              className="registration-step-panel__subtitle"
              id="publication-support-heading"
            >
              Research Publication Support
            </h3>
            <p className="fee_ptag">
              Increase the impact of your research with structured support for
              publication in Q1, Q2, Q3, Q4 Scopus indexed journals.
            </p>

            <div
              className="offer-list"
              role="radiogroup"
              aria-labelledby="publication-support-heading"
            >
              <label
                className={`offer-list__option${!selectedJournalId ? " is-selected" : ""}`}
              >
                <input
                  type="radio"
                  name="journal_support"
                  value=""
                  checked={!selectedJournalId}
                  onChange={() => setSelectedJournalId(null)}
                />
                <span className="offer-list__spacer" aria-hidden="true" />
                <span className="offer-list__details">
                  <strong>No publication support</strong>
                  <small>Continue without journal support</small>
                </span>
                <span className="offer-list__price">Optional</span>
              </label>
              {publicationSupport.map((offer) => {
                const isSelected = selectedJournalId === offer.id;

                return (
                  <label
                    className={`offer-list__option${isSelected ? " is-selected" : ""}`}
                    key={offer.id}
                  >
                    <input
                      type="radio"
                      name="journal_support"
                      value={offer.id}
                      checked={isSelected}
                      onChange={() => setSelectedJournalId(offer.id)}
                    />
                    <span className="offer-list__icon" aria-hidden="true">
                      <BookOpenText size={19} strokeWidth={1.8} />
                    </span>
                    <span className="offer-list__details">
                      <strong>{offer.journal}</strong>
                      <small>
                        {offer.badge} · Regular $
                        {offer.regularPrice.toLocaleString()} · Save $
                        {offer.save.toLocaleString()}
                      </small>
                    </span>
                    <span className="offer-list__price">
                      ${offer.offerPrice.toLocaleString()}
                      <small>USD</small>
                    </span>
                  </label>
                );
              })}
            </div>
            <View />
            <h3 className="registration-step-panel__subtitle">
              Additional services
            </h3>
            <div className="service-list">
              {addons.map((item) => {
                const isSelected = selectedAddonIds.includes(item.id);
                const ServiceIcon = addonIcons[item.id];

                return (
                  <label
                    className={`service-list__option${isSelected ? " is-selected" : ""}`}
                    key={item.id}
                  >
                    <input
                      type="checkbox"
                      name="additional_services"
                      value={item.id}
                      checked={isSelected}
                      onChange={() =>
                        setSelectedAddonIds((currentIds) =>
                          isSelected
                            ? currentIds.filter((id) => id !== item.id)
                            : [...currentIds, item.id],
                        )
                      }
                    />
                    <span className="service-list__icon" aria-hidden="true">
                      <ServiceIcon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="service-list__details">
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </span>
                    <span className="service-list__price">
                      ${item.price}
                      <small>{item.currency}</small>
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          <section
            className="registration-step-panel"
            data-step="4"
            hidden={currentStep !== 4}
          >
            <h2 className="registration-step-panel__title">Your details</h2>
            <div className="conf-form__grid">
              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="title">
                  Title
                </label>
                <select
                  className="conf-form__control"
                  id="title"
                  name="Title"
                  defaultValue=""
                  required={currentStep === 4}
                >
                  <option value="" disabled>
                    Select Title
                  </option>
                  <option>Mr</option>
                  <option>Ms</option>
                  <option>Mrs</option>
                  <option>Dr</option>
                  <option>Prof</option>
                </select>
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="first_name">
                  First Name
                </label>
                <input
                  className="conf-form__control"
                  id="first_name"
                  type="text"
                  name="first_name"
                  placeholder="First Name"
                  required={currentStep === 4}
                />
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="last_name">
                  Last Name
                </label>
                <input
                  className="conf-form__control"
                  id="last_name"
                  type="text"
                  name="last_name"
                  placeholder="Last Name"
                  required={currentStep === 4}
                />
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="certificate_name">
                  Certificate Name
                </label>
                <input
                  className="conf-form__control"
                  id="certificate_name"
                  type="text"
                  name="certificate_name"
                  placeholder="Certificate Name"
                  required={currentStep === 4}
                />
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="dateofbirth">
                  Date of Birth
                </label>
                <input
                  className="conf-form__control"
                  id="dateofbirth"
                  type="date"
                  name="DOB"
                  max="2020-01-01"
                  required={currentStep === 4}
                />
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="nationality">
                  Nationality
                </label>
                <input
                  className="conf-form__control"
                  id="nationality"
                  type="text"
                  name="nationality"
                  placeholder="Nationality"
                  required={currentStep === 4}
                />
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="department">
                  Department
                </label>
                <input
                  className="conf-form__control"
                  id="department"
                  type="text"
                  name="department"
                  placeholder="Department"
                  required={currentStep === 4}
                />
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="institution">
                  Institution
                </label>
                <input
                  className="conf-form__control"
                  id="institution"
                  type="text"
                  name="institution"
                  placeholder="Institution"
                  required={currentStep === 4}
                />
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="number">
                  Mobile Number
                </label>
                <input
                  className="conf-form__control"
                  id="number"
                  type="tel"
                  name="number"
                  placeholder="Mobile Number with Country Code"
                  required={currentStep === 4}
                />
              </div>

              <div className="conf-form__group">
                <label className="conf-form__label" htmlFor="email">
                  E-mail
                </label>
                <input
                  className="conf-form__control"
                  id="email"
                  type="email"
                  name="email"
                  placeholder="E-mail"
                  required={currentStep === 4}
                />
              </div>
            </div>
          </section>

          <section
            className="registration-step-panel"
            data-step="5"
            hidden={currentStep !== 5}
          >
            <h2 className="registration-step-panel__title">Payment</h2>
            <div className="payment-review">
              <span className="payment-review__icon" aria-hidden="true">
                05
              </span>
              <h3>Your registration is ready for payment</h3>
              <p>
                Review the live breakdown{" "}
                <span className="right_txt">to the right</span>
                <span className="bottom_txt">below</span>. Accept the terms,
                then continue to secure checkout.
              </p>
              <div className="payment-review__secure">
                <span aria-hidden="true">✓</span>
                Secure payment powered by Razorpay
              </div>
            </div>
          </section>

          <div className="registration-step-navigation">
            <button
              className="registration-step-navigation__button registration-step-navigation__button--back"
              type="button"
              onClick={() => {
                setCurrentStep((step) => Math.max(step - 1, 1));
                scrollToStepper();
              }}
              disabled={currentStep === 1 || isCheckingOut}
            >
              Back
            </button>
            {currentStep < steps.length && (
              <button
                className="registration-step-navigation__button"
                type="button"
                onClick={goToNextStep}
              >
                Continue
              </button>
            )}
          </div>
        </form>
        <aside
          className="registration-summary"
          aria-label="Registration price breakdown"
          hidden={currentStep === 1}
        >
          <div className="registration-summary__header">
            <span>YOUR REGISTRATION</span>
            <h2>Price breakdown</h2>
          </div>
          <div className="registration-summary__body">
            <div className="registration-summary__membership">
              <div>
                <h3>Premium Membership</h3>
                <p>Save 5% on your registration fee</p>
                <span>$20 membership fee</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={discount}
                  onChange={(event) => setDiscount(event.target.checked)}
                  aria-label="Add Premium Membership for $20 and get 5% off"
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="registration-summary__rows">
              {fee && (
                <p className="price-breakdown__row">
                  <span>Registration</span>
                  <strong>{formatCurrency(registrationFeeCents)}</strong>
                </p>
              )}
              {selectedJournal && (
                <p className="price-breakdown__row">
                  <span>Journal support</span>
                  <strong>+ {formatCurrency(journalSupportCents)}</strong>
                </p>
              )}
              {selectedAddons.map((item) => (
                <p className="price-breakdown__row" key={item.id}>
                  <span>{item.title}</span>
                  <strong>+ {formatCurrency(item.price * 100)}</strong>
                </p>
              ))}
              {membershipDiscountCents > 0 && (
                <p className="price-breakdown__row">
                  <span>Membership discount</span>
                  <strong>- {formatCurrency(membershipDiscountCents)}</strong>
                </p>
              )}
              {membershipFeeCents > 0 && (
                <p className="price-breakdown__row">
                  <span>Membership fee</span>
                  <strong>+ {formatCurrency(membershipFeeCents)}</strong>
                </p>
              )}
              {hasSelectedPrices && (
                <>
                  <p className="price-breakdown__row">
                    <span>Subtotal</span>
                    <strong>{formatCurrency(subtotalCents)}</strong>
                  </p>
                  <p className="price-breakdown__row">
                    <span>Bank charge (6%)</span>
                    <strong>{formatCurrency(convenienceCents)}</strong>
                  </p>
                </>
              )}
            </div>
            {hasSelectedPrices && (
              <div className="registration-summary__total">
                <span>{fee ? "Total due" : "Estimated total"}</span>
                <strong>{formatCurrency(totalCents)}</strong>
              </div>
            )}
            {!fee && (
              <p className="registration-summary__note">
                Choose your registration price in step 2 to complete this
                estimate.
              </p>
            )}
            {currentStep === 5 && (
              <>
                <label className="t-c">
                  <input
                    type="checkbox"
                    name="termsAccepted"
                    value="true"
                    form="registration-form"
                    required
                  />
                  <span>
                    I agree to the{" "}
                    <a
                      href="/Terms-and-Conditions"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Terms and Conditions
                    </a>
                  </span>
                </label>
                <button
                  className="registration-summary__checkout"
                  type="submit"
                  form="registration-form"
                  disabled={isCheckingOut}
                >
                  {isCheckingOut
                    ? "Opening checkout..."
                    : "Continue to payment"}
                </button>
              </>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
};

export default FeeForm;
