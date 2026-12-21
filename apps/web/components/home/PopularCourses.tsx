"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CourseIcon } from "@/components/courses/CourseIcon";
import { Container } from "@/components/layout/Container";
import {
  ArrowRightIcon,
  CalendarIcon,
  CertificateIcon,
  DownloadIcon,
} from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { popularCourses } from "@/content/home";
import styles from "./PopularCourses.module.css";

/**
 * "Our diplomas": a row of diploma cards (photo with a round category
 * badge, category, title, topic pill, type + duration, View course and
 * Syllabus buttons). Where the cards don't all fit, the row scrolls
 * sideways and arrow buttons appear.
 */
export function PopularCourses() {
  const { heading, text, allCourses, courses } = popularCourses;
  const rowRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setCanPrev(row.scrollLeft > 4);
    setCanNext(row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const first = window.setTimeout(update, 0);
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.clearTimeout(first);
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : row.clientWidth;
    row.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="courses" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.head}>
          <SectionHeading
            tone="light"
            eyebrow={popularCourses.eyebrow}
            before={heading.before}
            accent={heading.accent}
            className={styles.heading}
          />
          <p className={styles.text}>{text}</p>
        </div>

        <div className={styles.carousel}>
          <ul ref={rowRef} className={styles.row}>
            {courses.map((course) => (
              <li key={course.title} className={styles.card}>
                <div className={styles.photo}>
                  <Image
                    src={course.image.src}
                    alt=""
                    width={course.image.width}
                    height={course.image.height}
                    sizes="(max-width: 640px) 82vw, (max-width: 1100px) 44vw, 360px"
                    quality={85}
                  />
                  <span className={styles.badge} aria-hidden="true">
                    <CourseIcon icon={course.icon} size={26} />
                  </span>
                </div>
                <div className={styles.body}>
                  <p className={styles.category}>{course.category}</p>
                  <h3 className={styles.title}>{course.title}</h3>
                  <span className={styles.pill}>{course.focus}</span>
                  <ul className={styles.meta}>
                    <li>
                      <CertificateIcon size={20} /> {popularCourses.typeLabel}
                    </li>
                    <li>
                      <CalendarIcon size={20} /> {course.duration}
                    </li>
                  </ul>
                  <div className={styles.actions}>
                    <a className={styles.view} href={course.courseHref}>
                      {popularCourses.viewLabel}
                    </a>
                    <a
                      className={styles.syllabus}
                      href={course.syllabusUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <DownloadIcon /> {popularCourses.syllabusLabel}
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {canPrev && (
            <button
              type="button"
              className={`${styles.arrow} ${styles.prev}`}
              aria-label={popularCourses.prevLabel}
              onClick={() => scrollBy(-1)}
            >
              <ArrowRightIcon size={20} />
            </button>
          )}
          {canNext && (
            <button
              type="button"
              className={`${styles.arrow} ${styles.next}`}
              aria-label={popularCourses.nextLabel}
              onClick={() => scrollBy(1)}
            >
              <ArrowRightIcon size={20} />
            </button>
          )}
        </div>

        <p className={styles.all}>
          <a href={allCourses.href}>
            {allCourses.label} <ArrowRightIcon size={15} />
          </a>
        </p>
      </Container>
    </section>
  );
}
