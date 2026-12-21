"use client";

import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { ArrowRightIcon, ChatIcon, ChevronDownIcon } from "@/components/ui/icons";
import {
  coursesFilter,
  helpBox,
  type CourseCategory,
  type DurationFilter,
} from "@/content/courses";
import { CategorySection } from "./CategorySection";
import { CourseIcon } from "./CourseIcon";
import styles from "./CoursesBrowser.module.css";

const ALL = "all";
const CORPORATE = "corporate-training";

const size = (c: CourseCategory) => c.diplomas.length + c.shortCourses.length;

/**
 * Filter bar (category + duration dropdowns) under the banner, then one
 * section per category (Saishree 2026-12-21, design B). Choosing a
 * category shows only that section. Areas without courses yet are grouped
 * in a "Coming soon" row when all categories are shown.
 */
export function CoursesBrowser({ categories }: { categories: CourseCategory[] }) {
  const [category, setCategory] = useState(ALL);
  const [duration, setDuration] = useState<DurationFilter>("all");

  // Banner tiles link to #category-id: show that category and scroll to it.
  const fromHash = useCallback(() => {
    const id = window.location.hash.slice(1);
    if (!categories.some((c) => c.id === id)) return;
    setCategory(id);
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        document.getElementById("course-list")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      ),
    );
  }, [categories]);

  useEffect(() => {
    const first = window.setTimeout(fromHash, 0); // page opened with a hash
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [fromHash]);

  // Apply the duration filter to each category.
  const filtered = categories.map((c) => ({
    ...c,
    diplomas: duration === "short" ? [] : c.diplomas,
    shortCourses: duration === "long" ? [] : c.shortCourses,
  }));
  const showing = filtered.filter((c) => category === ALL || c.id === category);
  const count = showing.reduce((n, c) => n + size(c), 0);

  const withCourses = showing.filter((c) => size(c) > 0);
  const single = category !== ALL ? showing[0] : undefined;
  // A single empty category still gets its own section (with an enquiry box).
  const sections = single && size(single) === 0 ? [single] : withCourses;
  const comingSoon =
    category === ALL && duration === "all"
      ? categories.filter((c) => size(c) === 0 && c.id !== CORPORATE)
      : [];
  const corporate = categories.find((c) => c.id === CORPORATE);
  const showCorporate = category === ALL && duration === "all" && corporate;

  // Category panel button: show that category with all its courses.
  const showCategory = (id: string) => {
    setCategory(id);
    requestAnimationFrame(() =>
      document.getElementById("course-list")?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  const filtersOn = category !== ALL || duration !== "all";
  const clear = () => {
    setCategory(ALL);
    setDuration("all");
    if (window.location.hash) history.replaceState(null, "", window.location.pathname);
  };

  return (
    <div className={styles.band}>
      <div className={styles.filterBar}>
        <Container className={styles.filterInner}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>{coursesFilter.category.label}</span>
            <span className={styles.select}>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value={ALL}>{coursesFilter.category.all}</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <ChevronDownIcon size={14} />
            </span>
          </label>

          <label className={styles.field}>
            <span className={styles.fieldLabel}>{coursesFilter.duration.label}</span>
            <span className={styles.select}>
              <select value={duration} onChange={(e) => setDuration(e.target.value as DurationFilter)}>
                {coursesFilter.duration.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDownIcon size={14} />
            </span>
          </label>

          <p className={styles.count} aria-live="polite">
            Showing <strong>{count} courses</strong>
          </p>
          {filtersOn && (
            <button type="button" className={styles.clear} onClick={clear}>
              {coursesFilter.clear}
            </button>
          )}
        </Container>
      </div>

      <Container className={styles.list}>
        <div id="course-list" className={styles.anchor} />
        {sections.map((c, i) => (
          <CategorySection
            key={c.id}
            category={c}
            index={i}
            single={category !== ALL}
            onSeeAll={showCategory}
            onShowAll={() => {
              clear();
              showCategory(ALL);
            }}
          />
        ))}

        {comingSoon.length > 0 && (
          <div className={styles.soon}>
            <h2 className={styles.soonHeading}>{coursesFilter.comingSoon.heading}</h2>
            <p className={styles.soonText}>{coursesFilter.comingSoon.text}</p>
            <div className={styles.soonGrid}>
              {comingSoon.map((c) => (
                <div key={c.id} id={c.id} className={styles.soonCard}>
                  <span className={styles.soonIcon}>
                    <CourseIcon icon={c.icon} size={20} />
                  </span>
                  <span className={styles.soonPill}>{coursesFilter.comingSoon.pill}</span>
                  <strong className={styles.soonTitle}>{c.name}</strong>
                  <span className={styles.soonDesc}>{c.description}</span>
                  <a href={coursesFilter.comingSoon.link.href} className={styles.soonLink}>
                    {coursesFilter.comingSoon.link.label} <ArrowRightIcon size={14} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {showCorporate && corporate.empty && (
          <div id={corporate.id} className={styles.corporate}>
            <span className={styles.corporateIcon}>
              <CourseIcon icon={corporate.icon} size={20} />
            </span>
            <span className={styles.corporateBody}>
              <strong>{corporate.name}</strong>
              <span>{corporate.description}</span>
            </span>
            <a href={corporate.empty.button.href} className={styles.corporateButton}>
              {corporate.empty.button.label} <ArrowRightIcon size={14} />
            </a>
          </div>
        )}

        <div className={styles.help}>
          <span className={styles.helpIcon}>
            <ChatIcon size={18} />
          </span>
          <span className={styles.helpBody}>
            <strong className={styles.helpTitle}>{helpBox.title}</strong>
            <span className={styles.helpText}>{helpBox.text}</span>
          </span>
          <a href={helpBox.button.href} className={styles.helpButton}>
            {helpBox.button.label} <ArrowRightIcon size={14} />
          </a>
        </div>
      </Container>
    </div>
  );
}
