"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import type { contactSection } from "@/content/home";
import styles from "./EnquiryForm.module.css";

type Copy = Pick<
  typeof contactSection,
  "interests" | "messagePlaceholder" | "submitLabel" | "reassurance"
>;

/**
 * Enquiry form. For now it only shows the form: sending enquiries to the
 * API (POST /api/v1/enquiries) is added in Step 3.
 */
export function EnquiryForm({ copy }: { copy: Copy }) {
  const [interests, setInterests] = useState<string[]>([]);

  const toggle = (item: string) =>
    setInterests((cur) => (cur.includes(item) ? cur.filter((i) => i !== item) : [...cur, item]));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault(); // Step 3: send to the API.
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <label className={styles.label}>
          Name
          <input className={styles.field} type="text" name="name" placeholder="Your full name" autoComplete="name" />
        </label>
        <label className={styles.label}>
          Phone
          <input className={styles.field} type="tel" name="phone" placeholder="Mobile number" autoComplete="tel" />
        </label>
        <label className={styles.label}>
          Email address
          <input className={styles.field} type="email" name="email" placeholder="yourname@email.com" autoComplete="email" />
        </label>
        <div className={styles.label} role="group" aria-label="Interested in">
          Interested in
          <span className={`${styles.field} ${styles.chips}`}>
            {copy.interests.map((item) => (
              <button
                key={item}
                type="button"
                className={styles.chip}
                aria-pressed={interests.includes(item)}
                onClick={() => toggle(item)}
              >
                {item}
              </button>
            ))}
          </span>
        </div>
      </div>
      <label className={`${styles.label} ${styles.message}`}>
        Message (Optional)
        <textarea className={styles.field} name="message" rows={2} placeholder={copy.messagePlaceholder} />
      </label>
      <button type="submit" className={styles.submit}>
        {copy.submitLabel} <ArrowRightIcon />
      </button>
      <p className={styles.note}>
        <span className={styles.noteInner}>
          <CheckIcon size={12} strokeWidth={2.8} className={styles.noteTick} />
          {copy.reassurance}
        </span>
      </p>
    </form>
  );
}
