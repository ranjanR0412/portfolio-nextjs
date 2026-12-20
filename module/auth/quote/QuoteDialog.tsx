"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";

import {
  QuoteWrapper,
  QuoteForm,
  QuoteTitle,
  QuoteDescription,
  QuoteLabel,
  SubmitButton,
  SuccessContainer,
  SuccessTitle,
  SuccessDescription,
} from "./quotestyle";

/* =====================================
   PROPS
===================================== */

interface QuoteDialogProps {
  open: boolean;
  onClose: () => void;
}

/* =====================================
   SERVICES
===================================== */

const services = [
  "Website Design & Development",
  "Video Editing",
  "Graphic Design",
];

/* =====================================
   COMPONENT
===================================== */

export default function QuoteDialog({
  open,
  onClose,
}: QuoteDialogProps) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [selectedServices, setSelectedServices] =
    useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  /* =====================================
     SELECT SERVICES
  ===================================== */

  const handleServiceChange = (service: string) => {
    setSelectedServices((previous) =>
      previous.includes(service)
        ? previous.filter((item) => item !== service)
        : [...previous, service]
    );

    setError("");
  };

  /* =====================================
     REDIRECT AFTER SUCCESS
  ===================================== */

  useEffect(() => {
  if (!success) return;

  const timer = window.setTimeout(() => {
    // Read the locale only after the form succeeds
    const currentLocale = window.location.pathname.split("/")[1];

    const locale =
      currentLocale === "en" ? currentLocale : "en";

    onClose();

    router.push(`/${locale}/portfolio`);
  }, 5000);

  return () => window.clearTimeout(timer);
}, [success, router, onClose]);

  /* =====================================
     CLOSE DIALOG
  ===================================== */

  const handleClose = () => {
    if (loading || success) return;

    setError("");
    onClose();
  };

  /* =====================================
     SUBMIT FORM
  ===================================== */

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (selectedServices.length === 0) {
      setError("Please select at least one service.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          services: selectedServices,
        }),
      });

      if (!response.ok) {
        throw new Error("Quote submission failed");
      }

      setSuccess(true);
    } catch {
      setError(
        "Unable to submit your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =====================================
     JSX
  ===================================== */

  return (
    <QuoteWrapper
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="quote-dialog-title"
    >
      <DialogContent>

        {success ? (

          /* SUCCESS SCREEN */

          <SuccessContainer>
            <SuccessTitle>
              Request Submitted Successfully!
            </SuccessTitle>

            <SuccessDescription>
              Thank you for contacting R-Craft Digital.
              <br />
              You'll be notified soon with your quotation.
              <br />
              <br />
              Redirecting to the Portfolio page in 5 seconds...
            </SuccessDescription>
          </SuccessContainer>

        ) : (

          /* QUOTE FORM */

          <QuoteForm onSubmit={handleSubmit}>

            <QuoteTitle id="quote-dialog-title">
              Get a Free Quote
            </QuoteTitle>

            <QuoteDescription>
              Tell us about your requirements and we'll
              get back to you with a personalized quotation.
            </QuoteDescription>

            {/* CUSTOMER NAME */}

            <TextField
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              fullWidth
              autoComplete="name"
                slotProps={{
                    htmlInput: {
                    maxLength: 100,
                    },
                }}
            />

            {/* EMAIL */}

            <TextField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              autoComplete="email"
            />

            {/* PHONE NUMBER */}

            <TextField
              label="Phone Number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              fullWidth
              autoComplete="tel"
                slotProps={{
                    htmlInput: {
                    maxLength: 20,
                    },
                }}
            />

            {/* SERVICES */}

            <QuoteLabel>
              Which services are you interested in?
            </QuoteLabel>

            <FormGroup>
              {services.map((service) => (
                <FormControlLabel
                  key={service}
                  label={service}
                  control={
                    <Checkbox
                      checked={selectedServices.includes(service)}
                      onChange={() =>
                        handleServiceChange(service)
                      }
                    />
                  }
                />
              ))}
            </FormGroup>

            {/* ERROR MESSAGE */}

            {error && (
              <Alert severity="error">
                {error}
              </Alert>
            )}

            {/* SUBMIT BUTTON */}

            <SubmitButton
              type="submit"
              disabled={loading}
              startIcon={
                loading ? (
                  <CircularProgress
                    size={18}
                    color="inherit"
                  />
                ) : undefined
              }
            >
              {loading
                ? "Submitting..."
                : "Submit Request"}
            </SubmitButton>

          </QuoteForm>
        )}

      </DialogContent>
    </QuoteWrapper>
  );
}