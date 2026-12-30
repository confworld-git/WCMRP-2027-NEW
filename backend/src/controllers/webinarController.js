import Webinar from "../models/Webinar.js";
import { sendWebinarAdminEmail } from "../utils/email.js";

export const webinarData = async (req, res) => {
  const {
    name,
    email,
    country,
    phoneNumber,
    designation,
    department,
    university,
  } = req.body || {};

  if (
    ![
      name,
      email,
      country,
      phoneNumber,
      designation,
      department,
      university,
    ].every((value) => typeof value === "string" && value.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Please fill in all required registration details.",
    });
  }

  let participant;
  try {
    participant = await Webinar.create({
      name,
      email,
      country,
      phoneNumber,
      designation,
      department,
      university,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Please check your registration details and try again.",
      });
    }
    console.error("Webinar registration failed:", error);
    return res.status(500).json({
      success: false,
      message: "Could not save your webinar registration. Please try again.",
    });
  }

  try {
    await sendWebinarAdminEmail(participant);
  } catch (error) {
    console.error("Webinar registration email delivery failed:", error);
    return res.status(502).json({
      success: false,
      saved: true,
      message:
        "Your webinar registration was saved, but we could not notify the admin. Please try again later.",
    });
  }

  return res.status(201).json({
    success: true,
    message: "Your webinar registration has been successfully submitted.",
  });
};
