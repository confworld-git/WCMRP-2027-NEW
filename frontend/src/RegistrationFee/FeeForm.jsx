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
  GraduationCap,
  MapPin,
  Microscope,
  Presentation,
  UsersRound,
} from "lucide-react";

const MEMBERSHIP_FEE_CENTS = 2000;
const MEMBERSHIP_DISCOUNT_RATE = 0.05;
const CONVENIENCE_FEE_RATE = 0.06;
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
  presentationType,
  selectedFee,
  setFee,
  setPresentationType,
}) {
  return (
    <section className="fee-section">
      <h2>{title}</h2>
      <div className="fee-table-wrap">
        <table className="fee-table">
          <thead>
            <tr>
              <th scope="col">Categories</th>
              {columns.map((col) => (
                <th scope="col" key={col}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.category}>
                <th scope="row">{row.category}</th>
                {row.fees.map((fee, i) => (
                  <td key={i}>
                    <label className="fee-option">
                      <input
                        type="radio"
                        name="registration_fee"
                        value={`${row.category}|${columns[i]}|${fee}`}
                        checked={
                          selectedFee?.presentationType === presentationType &&
                          selectedFee.category === row.category &&
                          selectedFee.column === columns[i]
                        }
                        onChange={() => {
                          setFee({
                            id: i,
                            category: row.category,
                            column: columns[i],
                            amount: fee,
                            presentationType,
                          });
                          setPresentationType(presentationType);
                        }}
                      />
                      <span>${fee}</span>
                    </label>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const FeeForm = () => {
  const navigate = useNavigate();
  const formRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [fee, setFee] = useState(null);
  const [presentationType, setPresentationType] = useState("");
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
  const steps = ["Your role", "Select price", "Add-ons", "Your details", "Payment"];

const scrollFormToTop = () => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const form = formRef.current;
      if (!form) return;

      const stickyHeader = document.querySelector(".navbar");
      const headerOffset =
        stickyHeader?.getBoundingClientRect().height ?? 0;

      const top =
        window.scrollY +
        form.getBoundingClientRect().top -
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

    if (currentStep === 2 && !fee) {
      toast.error("Please select a registration fee.");
      return;
    }

    const invalidControl = Array.from(
      activePanel.querySelectorAll("[required]"),
    ).find((control) => !control.checkValidity());
    if (invalidControl) {
      invalidControl.reportValidity();
      return;
    }

    setCurrentStep((step) => Math.min(step + 1, steps.length));
    scrollFormToTop();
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
      feePeriod: fee.column === "Standard (USD)" ? "Final (USD)" : fee.column,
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

      await loadRazorpayCheckout();
      if (!window.Razorpay) {
        throw new Error("Razorpay Checkout did not initialize.");
      }
      if (
        order.success !== true ||
        typeof order.keyId !== "string" ||
        typeof order.orderId !== "string" ||
        !Number.isSafeInteger(order.amount) ||
        order.amount <= 0 ||
        order.currency !== data.currency
      ) {
        throw new Error("The payment order response was invalid.");
      }
      console.log(order);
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
                item_variant: `${fee.presentationType} / ${fee.column}`,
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
                    feePeriod: fee.column,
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
            setPresentationType("");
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
      {/* <header className="registration-intro">
        <h1>Reserve your place</h1>
        <p>
          Complete your conference registration in five simple steps. Your
          selections and total stay up to date as you go.
        </p>
      </header> */}
      <section
        className="conference_registration_form has-summary"
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
      >
        <form
          ref={formRef}
          id="registration-form"
          className="conf-form"
          onSubmit={handleCheckout}
        >
          <nav className="registration-stepper" aria-label="Registration steps">
            {steps.map((label, index) => {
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
                  <span className="registration-stepper__number">
                    {stepNumber}
                  </span>
                  <span className="registration-stepper__label">{label}</span>
                </button>
              );
            })}
          </nav>

          <section
            className="registration-step-panel"
            data-step="1"
            hidden={currentStep !== 1}
          >
            <h2 className="registration-step-panel__title">
              Choose your participant profile
            </h2>
            <div className="conf-form__grid">
              <fieldset className="participant-roles">
                <legend className="participant-roles__legend">
                  Participant Category
                </legend>
                <div className="participant-roles__grid">
                  {[
                    {
                      value: "Academicians",
                      icon: BookOpenText,
                      description: "Faculty and academic professionals",
                    },
                    {
                      value: "Delegates",
                      icon: UsersRound,
                      description: "Industry professionals and attendees",
                    },
                    {
                      value: "Research scholars",
                      icon: Microscope,
                      description: "Researchers and PhD candidates",
                    },
                    {
                      value: "Student",
                      icon: GraduationCap,
                      description: "Undergraduate and postgraduate students",
                    },
                  ].map((role, index) => {
                    const RoleIcon = role.icon;

                    return (
                      <label className="participant-role" key={role.value}>
                        <input
                          type="radio"
                          name="participant_category"
                          value={role.value}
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
              </fieldset>

              <fieldset className="conf-form__group conf-form__fieldset role-choice-fieldset">
                <legend className="conf-form__label">
                  Presentation format
                </legend>
                <div className="conf-form__choices">
                  <label className="conf-form__choice">
                    <input
                      type="radio"
                      name="presentation_Category"
                      value="oral"
                      required={currentStep === 1}
                    />
                    <span>
                      <strong>Oral</strong>
                    </span>
                  </label>
                  <label className="conf-form__choice">
                    <input
                      type="radio"
                      name="presentation_Category"
                      value="poster"
                    />
                    <span>
                      <strong>Poster</strong>
                    </span>
                  </label>
                </div>
              </fieldset>

              <fieldset className="conf-form__group conf-form__fieldset role-choice-fieldset">
                <legend className="conf-form__label">Attendance type</legend>
                <div className="conf-form__choices">
                  {["Virtual", "Physical"].map((type) => (
                    <label className="conf-form__choice" key={type}>
                      <input
                        type="radio"
                        name="presentation_Type"
                        value={type}
                        required={currentStep === 1}
                        checked={presentationType === type}
                        onChange={() => {
                          setPresentationType(type);
                          setFee((currentFee) =>
                            currentFee?.presentationType === type
                              ? currentFee
                              : null,
                          );
                        }}
                      />
                      <span>
                        <strong>{type}</strong>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </section>

          <section
            className="registration-step-panel"
            data-step="2"
            hidden={currentStep !== 2}
          >
            <h2 className="registration-step-panel__title">Select price</h2>
            {presentationType ? (
              <section className="registration_fee_table">
                <FeeTable
                  {...(presentationType === "Physical"
                    ? data.physical
                    : data.virtual)}
                  presentationType={presentationType}
                  selectedFee={fee}
                  setFee={setFee}
                  setPresentationType={setPresentationType}
                />
              </section>
            ) : (
              <p className="registration-step-panel__hint">
                Go back to “Your role” and select a presentation type to view
                the available prices.
              </p>
            )}
            <span className="warning">
              *Indicates - UG/PG students only (You have to submit a soft copy
              of your university/college identity card as a proof)
            </span>
          </section>

          <section
            className="registration-step-panel"
            data-step="3"
            hidden={currentStep !== 3}
          >
            <h2 className="registration-step-panel__title">Add-ons</h2>
            <h3 className="registration-step-panel__subtitle">
              Research Publication Support
            </h3>
            <p className="fee_ptag">
              Increase the impact of your research with structured support for
              publication in Q1, Q2, Q3, Q4 Scopus indexed journals.
            </p>
            
            <section className="offer-grid">
              {publicationSupport.map((offer) => {
                const isSelected = selectedJournalId === offer.id;

                return (
                  <article
                    className={`offer-card${isSelected ? " is-selected" : ""}`}
                    key={offer.id}
                  >
                    <div className="offer-card__topline">
                      <span className="offer-card__icon" aria-hidden="true">
                        <BookOpenText size={19} strokeWidth={1.8} />
                      </span>
                      <span className="offer-badge">{offer.badge}</span>
                    </div>
                    <h3>{offer.journal}</h3>
                    <div className="offer-card__pricing">
                      <p className="offer-price">
                        ${offer.offerPrice.toLocaleString()}
                        <span>USD</span>
                      </p>
                      <p className="offer-regular">
                        Regular <s>${offer.regularPrice.toLocaleString()}</s>
                      </p>
                    </div>
                    <p className="offer-save">
                      <span>You save</span>
                      <strong>${offer.save.toLocaleString()}</strong>
                    </p>
                    <button
                      type="button"
                      className={isSelected ? "added" : ""}
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelectedJournalId((currentId) =>
                          currentId === offer.id ? null : offer.id,
                        )
                      }
                    >
                      {isSelected ? "Added to registration" : "Add journal support"}
                    </button>
                  </article>
                );
              })}
            </section>
            <View />
            <h3 className="registration-step-panel__subtitle">
              Additional services
            </h3>
            <section className="service-grid">
              {addons.map((item) => {
                const isSelected = selectedAddonIds.includes(item.id);
                const ServiceIcon = addonIcons[item.id];

                return (
                  <article
                    className={`service-card${isSelected ? " is-selected" : ""}`}
                    key={item.id}
                  >
                    <div className="service-card__heading">
                      <span className="service-card__icon" aria-hidden="true">
                        <ServiceIcon size={20} strokeWidth={1.8} />
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p className="service-desc">{item.description}</p>
                      </div>
                    </div>
                    <p className="service-price">
                      ${item.price}
                      <span>{item.currency}</span>
                    </p>
                    <button
                      type="button"
                      className={isSelected ? "added" : ""}
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelectedAddonIds((currentIds) =>
                          isSelected
                            ? currentIds.filter((id) => id !== item.id)
                            : [...currentIds, item.id],
                        )
                      }
                    >
                      {isSelected ? "Added to registration" : "Add service"}
                    </button>
                  </article>
                );
              })}
            </section>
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
                Review the live breakdown on the right, accept the terms, then
                continue to secure checkout.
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
                scrollFormToTop();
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
                <p className="price-breakdown__row">
                  <span>Registration</span>
                  <strong>
                    {fee
                      ? formatCurrency(registrationFeeCents)
                      : "Select in step 2"}
                  </strong>
                </p>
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
                <p className="price-breakdown__row">
                  <span>Membership discount</span>
                  <strong>- {formatCurrency(membershipDiscountCents)}</strong>
                </p>
                <p className="price-breakdown__row">
                  <span>Membership fee</span>
                  <strong>+ {formatCurrency(membershipFeeCents)}</strong>
                </p>
                <p className="price-breakdown__row">
                  <span>Subtotal</span>
                  <strong>{formatCurrency(subtotalCents)}</strong>
                </p>
                <p className="price-breakdown__row">
                  <span>Bank charge (6%)</span>
                  <strong>{formatCurrency(convenienceCents)}</strong>
                </p>
              </div>
              <div className="registration-summary__total">
                <span>{fee ? "Total due" : "Estimated total"}</span>
                <strong>{formatCurrency(totalCents)}</strong>
              </div>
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
