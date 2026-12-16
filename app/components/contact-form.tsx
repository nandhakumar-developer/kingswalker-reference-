"use client";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { enquiryTypes, fields, serviceOptions, validateEnquiry } from "../lib/enquiry";

export function ContactForm({ initialService }: { initialService: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState("");
  const submitting = useRef(false);
  const result = useRef<HTMLDivElement>(null);
  const feedback = (key: string) => errors[key] && <span id={`error-${key}`} className="field-error">{errors[key]}</span>;
  const fieldProps = (key: string) => ({ id: key, name: key, required: true, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `error-${key}` : undefined });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    data.consent = form.querySelector<HTMLInputElement>("#consent")?.checked ? "yes" : "";
    const payload = { ...data, consent: data.consent === "yes" };
    const validation = validateEnquiry(payload);
    setErrors(validation.errors);
    setMessage("");
    const focusError = (next: Record<string, string>) => {
      const key = Object.keys(next)[0];
      if (key) requestAnimationFrame(() => (form.elements.namedItem(key) as HTMLElement | null)?.focus());
    };
    if (Object.keys(validation.errors).length) { focusError(validation.errors); return; }
    submitting.current = true;
    setBusy(true);
    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(15000) });
      const body = await response.json();
      if (!response.ok || typeof body.id !== "string") {
        setMessage(body.message || "We could not submit your enquiry. Please try again.");
        if (body.errors) { setErrors(body.errors); focusError(body.errors); }
        return;
      }
      setReceipt(body.id);
      requestAnimationFrame(() => result.current?.focus());
    } catch {
      setMessage("The connection did not complete. Please try submitting again.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  if (receipt) return <div ref={result} tabIndex={-1} className="form-success"><CheckCircle2 size={40} strokeWidth={1.5} aria-hidden /><h2>Enquiry received.</h2><p>Your business enquiry has been securely recorded.</p><p className="receipt">Reference {receipt}</p><button type="button" className="button outline" onClick={() => setReceipt("")}>Submit another enquiry</button></div>;

  return <form className="enquiry-form" id="enquiry" data-reveal="card" onSubmit={submit} noValidate aria-busy={busy}>
    <h2>Business enquiry</h2><p>All fields are required.</p>
    <div className="form-grid">
      {fields.map(field => <div className="field" key={field.key}><label htmlFor={field.key}>{field.label}</label><input {...fieldProps(field.key)} type={field.type} autoComplete={field.auto} maxLength={field.max} placeholder={field.placeholder} />{feedback(field.key)}</div>)}
      <div className="field"><label htmlFor="service">Business division</label><select {...fieldProps("service")} defaultValue={initialService}><option value="">Select a division</option>{serviceOptions.map(option => <option value={option.id} key={option.id}>{option.title}</option>)}</select>{feedback("service")}</div>
      <div className="field full"><label htmlFor="type">Enquiry type</label><select {...fieldProps("type")} defaultValue=""><option value="">Select an enquiry type</option>{enquiryTypes.map(type => <option key={type}>{type}</option>)}</select>{feedback("type")}</div>
      <div className="field full"><label htmlFor="requirements">Requirement description</label><textarea {...fieldProps("requirements")} rows={5} maxLength={3000} placeholder="Tell us about your products, quantities, destination or business requirements." />{feedback("requirements")}</div>
      <div hidden aria-hidden="true"><label htmlFor="website">Leave this blank</label><input name="website" id="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="field full"><div className="consent"><input type="checkbox" {...fieldProps("consent")} /><label htmlFor="consent">I agree to Kings Walker using these details to respond to this enquiry.</label></div><a href="#privacy" className="privacy-link">Read the enquiry privacy notice</a>{feedback("consent")}</div>
    </div>
    <div aria-live="polite" className="form-message">{message}</div>
    <button className="button" type="submit" disabled={busy}>{busy ? "Submitting enquiry…" : "Submit Business Enquiry"}<ArrowUpRight size={18} aria-hidden /></button>
  </form>;
}
