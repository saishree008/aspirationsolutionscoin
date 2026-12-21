"use client";

import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { ArrowRightIcon, ChatIcon, GridIcon } from "@/components/ui/icons";
import { coursesFilter, helpBox, type CourseCategory } from "@/content/courses";
import { CategorySection } from "./CategorySection";
import { CourseIcon } from "./CourseIcon";
import styles from "./CoursesBrowser.module.css";

const ALL = "all";

/**
 * Filter bar under the banner, then the categories as expandable panels
 * (Saishree 2026-12-21). A banner tile link (#category-id) opens that
 * panel and scrolls to it. The first panel starts open.
 */
export function CoursesBrowser({ categories }: { categories: CourseCategory[] }) {
  const [selected, setSelected] = useState(ALL);
  const [open, setOpen] = useState<Set<string>>(() => new Set([categories[0]?.id]));

  const size = (c: CourseCategory) => c.diplomas.length + c.shortCourses.length;
  const total = categories.reduce((n, c) => n + size(c), 0);
  const options = [
    { id: ALL, name: coursesFilter.allLabel, count: total, icon: <GridIcon size={16} /> },
    ...categories.map((c) => ({
      id: c.id,
      name: c.name,
      count: size(c),
      icon: <CourseIcon icon={c.icon} size={16} />,
    })),
  ];
  const visible = selected === ALL ? categories : categories.filter((c) => c.id === selected);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // Open the panel named in the URL hash, then scroll to it once open.
  const openFromHash = useCallback(() => {
    const id = window.location.hash.slice(1);
    if (!categories.some((c) => c.id === id)) return;
    setSelected(ALL);
    setOpen((prev) => new Set(prev).add(id));
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  }, [categories]);

  useEffect(() => {
    const first = window.setTimeout(openFromHash, 0); // page opened with a hash
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [openFromHash]);

  const choose = (id: string) => {
    setSelected(id);
    if (id !== ALL) setOpen((prev) => new Set(prev).add(id));
  };

  return (
    <div className={styles.band}>
      <div className={styles.filterBar}>
        <Container>
          <ul className={styles.options} aria-label={coursesFilter.heading}>
            {options.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  className={`${styles.option} ${selected === o.id ? styles.active : ""}`}
                  aria-pressed={selected === o.id}
                  onClick={() => choose(o.id)}
                >
                  <span className={styles.optionIcon}>{o.icon}</span>
                  {o.name}
                  {o.count > 0 && <span className={styles.count}>{o.count}</span>}
                </button>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Container className={styles.list}>
        {visible.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            open={open.has(category.id)}
            onToggle={() => toggle(category.id)}
          />
        ))}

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
