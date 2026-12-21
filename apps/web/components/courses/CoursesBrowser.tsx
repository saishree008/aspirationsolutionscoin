"use client";

import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ArrowRightIcon, ChatIcon, GridIcon } from "@/components/ui/icons";
import { coursesFilter, helpBox, type CourseCategory } from "@/content/courses";
import { CategorySection } from "./CategorySection";
import { CourseIcon } from "./CourseIcon";
import styles from "./CoursesBrowser.module.css";

const ALL = "all";

/**
 * Category filter (sidebar on laptops, chip row on phones) next to the
 * course list. Choosing a category shows only that category.
 */
export function CoursesBrowser({ categories }: { categories: CourseCategory[] }) {
  const [selected, setSelected] = useState(ALL);
  const size = (c: CourseCategory) => c.diplomas.length + c.shortCourses.length;
  const total = categories.reduce((n, c) => n + size(c), 0);
  const options = [
    { id: ALL, name: coursesFilter.allLabel, count: total, icon: <GridIcon /> },
    ...categories.map((c) => ({
      id: c.id,
      name: c.name,
      count: size(c),
      icon: <CourseIcon icon={c.icon} />,
    })),
  ];
  const visible = selected === ALL ? categories : categories.filter((c) => c.id === selected);

  return (
    <div className={styles.band}>
      <Container className={styles.layout}>
        <aside className={styles.aside}>
          <div className={styles.filter}>
            <p className={styles.filterHeading} id="course-filter-heading">
              {coursesFilter.heading}
            </p>
            <ul className={styles.options} aria-labelledby="course-filter-heading">
              {options.map((o) => (
                <li key={o.id}>
                  <button
                    type="button"
                    className={`${styles.option} ${selected === o.id ? styles.active : ""}`}
                    aria-pressed={selected === o.id}
                    onClick={() => setSelected(o.id)}
                  >
                    <span className={styles.optionIcon}>{o.icon}</span>
                    <span className={styles.optionName}>{o.name}</span>
                    {o.count > 0 && <span className={styles.count}>{o.count}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.help}>
            <span className={styles.helpIcon}>
              <ChatIcon size={18} />
            </span>
            <p className={styles.helpTitle}>{helpBox.title}</p>
            <p className={styles.helpText}>{helpBox.text}</p>
            <a href={helpBox.button.href} className={styles.helpButton}>
              {helpBox.button.label} <ArrowRightIcon size={14} />
            </a>
          </div>
        </aside>

        <div className={styles.list}>
          {visible.map((category) => (
            <CategorySection key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </div>
  );
}
